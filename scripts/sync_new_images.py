"""Copy New images into static/review-images and update content (Memory Holes)."""
import runpy
from pathlib import Path

if __name__ == "__main__":
    runpy.run_path(str(Path(__file__).resolve().parent / "build_memory_holes.py"), run_name="__main__")