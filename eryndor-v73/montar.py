"""Monta a versão de teste usando somente a biblioteca padrão do Python."""
from pathlib import Path
import sys
import zlib

base = Path(__file__).resolve().parent
src = base / "src"
def read(name):
    return (src / name).read_text(encoding="utf-8")

order = read("ordem.txt").splitlines()
if sorted(order) != sorted(p.name for p in src.glob("*.js")):
    sys.exit("Confira arquivos ausentes ou repetidos em src/ordem.txt")
script = "\n".join(f"// {name}\n{read(name)}" for name in order)
html = read("pagina.html").replace("/* ESTILOS */", read("interface.css")).replace("/* CODIGO */", script)
if script not in html or "<style>" not in html:
    sys.exit("Confira os marcadores de montagem da página")
worker = read("offline.template")
assets = b"".join((base / name).read_bytes() for name in ("efeitos.js", "temas.js"))
version = format(zlib.crc32((html + worker).encode() + assets), "08x")
for filename, text in [("index.html", html), ("sw.js", worker.replace("VERSAO", version))]:
    path = base / filename
    if "--check" in sys.argv:
        if not path.exists() or path.read_text(encoding="utf-8") != text:
            sys.exit(f"{filename} desatualizado. Execute montar.py")
    else:
        path.write_text(text, encoding="utf-8")
print("Eryndor • equipe", version)
