for f in public/images/*.jpg; do
  ffmpeg -i "$f" -c:v libwebp -quality 80 "${f%.jpg}.webp" -y
  rm "$f"
done
