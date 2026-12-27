"""Generate timeline narration. Run from the repository root.
Requires piper-tts, lameenc, numpy and the northern English male Piper model.
Set PIPER_MODEL to the model's .onnx path and PIPER_CONFIG to its JSON config.
See dist/narration-credits.html for attribution.
"""
import json
import os
from pathlib import Path
import subprocess
import numpy as np
import lameenc
import onnxruntime as ort
from piper_tts import PiperVoice, SynthesisConfig

model = os.environ["PIPER_MODEL"]
config = os.environ["PIPER_CONFIG"]
voice = PiperVoice.load(model, config_path=config)
options = ort.SessionOptions()
options.intra_op_num_threads = 2
voice.session = ort.InferenceSession(model, sess_options=options)
lines = json.loads(subprocess.check_output(["node", "render/export-narration.cjs"]))
out = Path("dist/journeys")
out.mkdir(exist_ok=True)
settings = SynthesisConfig(length_scale=1.08, noise_scale=.52, noise_w_scale=.38)
for index, line in lines:
    samples = [chunk.audio_int16_array for chunk in voice.synthesize(line, settings)]
    samples.append(np.zeros(int(voice.config.sample_rate * .32), dtype=np.int16))
    encoder = lameenc.Encoder()
    encoder.set_bit_rate(64)
    encoder.set_in_sample_rate(voice.config.sample_rate)
    encoder.set_channels(1)
    encoder.set_quality(5)
    audio = encoder.encode(np.concatenate(samples).astype("<i2").tobytes()) + encoder.flush()
    (out / f"{index}.mp3").write_bytes(audio)
