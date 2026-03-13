"""
Hintergrund vom Julius-Foto freistellen.
Aufruf: python3 scripts/remove_bg.py /pfad/zum/foto.jpg
Das Ergebnis wird als public/julius.png gespeichert.
"""
import sys
import os
from pathlib import Path

def main():
    if len(sys.argv) < 2:
        print("Aufruf: python3 scripts/remove_bg.py /pfad/zum/foto.jpg")
        sys.exit(1)

    input_path = sys.argv[1]
    if not os.path.exists(input_path):
        print(f"Datei nicht gefunden: {input_path}")
        sys.exit(1)

    try:
        from rembg import remove
        from PIL import Image
        import io
    except ImportError as e:
        print(f"Abhängigkeit fehlt: {e}")
        print("Installieren: pip3 install rembg pillow onnxruntime")
        sys.exit(1)

    print(f"Verarbeite: {input_path} ...")

    with open(input_path, "rb") as f:
        input_data = f.read()

    # Hintergrund entfernen
    output_data = remove(input_data)

    # Als PNG speichern (mit Transparenz)
    output_dir = Path(__file__).parent.parent / "public"
    output_dir.mkdir(exist_ok=True)
    output_path = output_dir / "julius.png"

    img = Image.open(io.BytesIO(output_data)).convert("RGBA")

    # Optional: auf quadratisches Format zuschneiden (für Kreisdarstellung)
    w, h = img.size
    min_dim = min(w, h)
    left = (w - min_dim) // 2
    top = (h - min_dim) // 2
    img = img.crop((left, top, left + min_dim, top + min_dim))

    img.save(str(output_path), "PNG")
    print(f"Gespeichert als: {output_path}")
    print("Fertig! Nun in Solution.jsx den src von '/julius.jpg' auf '/julius.png' ändern.")

if __name__ == "__main__":
    main()
