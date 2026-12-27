set -eo pipefail
convert scenes/$1.webp -depth 8 rgb:- | ../render/render $1 | ffmpeg -loglevel error -y -f rawvideo -pix_fmt rgb24 -s 500x330 -r 24 -i - -vf format=yuv420p -c:v libx264 -threads 2 -preset veryfast -crf 20 -movflags +faststart -an clips/$1.mp4
