"""Record each English introduction as one line with the timeline narrator.
Use the same environment and model as generate-narration.py, then run
node render/index-datelines.cjs. Pass specific row IDs for partial builds.
"""
import hashlib
import json
import os
from pathlib import Path
from multiprocessing import Pool
import subprocess
import sys

import lameenc
import numpy as np
import onnxruntime as ort
from piper_tts import PiperVoice, SynthesisConfig
from piper_tts.config import PiperConfig

small = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
tens = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split()

def count(n):
    if n < 20:
        return small[n]
    for size, unit in [(1000000, 'million'), (1000, 'thousand'), (100, 'hundred'), (10, '')]:
        if n >= size:
            a, b = divmod(n, size)
            start = count(a) + ' ' + unit if unit else tens[a]
            return start + (' ' + count(b) if b else '')

def number(value):
    whole, _, decimal = value.partition('.')
    return count(int(whole)) + (' point ' + ' '.join(small[int(d)] for d in decimal) if decimal else '')

def date(text):
    if text == 'Now':
        return 'today'
    value, units = text.replace(',', '').split(' ', 1)
    if units not in ('BCE', 'CE'):
        return number(value) + ' ' + units
    n = int(value)
    if units == 'BCE' and n >= 100000:
        amount = number(f'{n/1000000:g}') + ' million' if n >= 1000000 else count(n)
        return 'about ' + amount + ' years ago'
    if units == 'CE' and (1100 <= n < 2000 or n >= 2010):
        century, year = divmod(n, 100)
        return count(century) + (' hundred' if not year else (' oh ' if year < 10 else ' ') + count(year))
    return count(n) + ' B C E' if units == 'BCE' else 'the year ' + count(n) + ' C E'

def line(row):
    place = row['place'].replace('USA','United States').replace('CERN','Sern').replace('Global','Earth')
    return place + ', ' + date(row['date']) + '.'

def setup():
    global voice
    options = ort.SessionOptions()
    options.intra_op_num_threads = 1
    config = PiperConfig.from_dict(json.loads(Path(os.environ['PIPER_CONFIG']).read_text()))
    assert config.num_speakers == 1
    voice = PiperVoice(session=ort.InferenceSession(os.environ['PIPER_MODEL'], sess_options=options,
                                                    providers=['CPUExecutionProvider']), config=config)

def record(row):
    settings = SynthesisConfig(length_scale=1.08, noise_scale=.52, noise_w_scale=.38)
    samples = [chunk.audio_int16_array for chunk in voice.synthesize(line(row), settings)]
    assert samples and np.max(np.abs(samples[0])) > 500
    samples.append(np.zeros(int(voice.config.sample_rate * .16), dtype=np.int16))
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(voice.config.sample_rate)
    encoder.set_channels(1)
    encoder.set_quality(5)
    audio = encoder.encode(np.concatenate(samples).astype('<i2').tobytes()) + encoder.flush()
    Path('dist/datelines/en', str(row['id']) + '.mp3').write_bytes(audio)
    return row['id'], line(row)

if __name__ == '__main__':
    # The story recordings use this exact Northern English Male medium voice.
    digest = hashlib.sha256(Path(os.environ['PIPER_MODEL']).read_bytes()).hexdigest()
    if digest != '41199d55776c142c151e018cf77bea80ca5f01b7b834f81cd781df5b751bf2fb':
        raise ValueError('Use the English story model. See dist/narration-credits.html.')
    rows = json.loads(subprocess.check_output(['node', 'render/export-datelines.cjs']))
    if sys.argv[1:]:
        ids = set(map(int, sys.argv[1:]))
        rows = [row for row in rows if row['id'] in ids]
    for row in rows:
        line(row)
    with Pool(min(len(rows), 5), initializer=setup) as pool:
        for i, result in enumerate(pool.imap(record, rows), 1):
            if len(rows) < 20 or i % 100 == 0 or i == len(rows):
                print(i, result, flush=True)
