"""Refresh the two-epoch public JPL reference. The runtime and ordinary checks are offline."""
import csv
import json
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import Request, urlopen

bodies = {"Sun": 10, "Moon": 301, "Mercury": 199, "Venus": 299, "Mars": 499, "Jupiter": 599,
          "Saturn": 699, "Uranus": 799, "Neptune": 899, "Pluto": 999}
epochs = ["2000-01-01T12:00:00Z", "2024-04-08T18:00:00Z"]
records = {key: {} for key in epochs}
for name, target in bodies.items():
    params = {"format": "json", "COMMAND": str(target), "CENTER": "500@399", "EPHEM_TYPE": "OBSERVER",
              "MAKE_EPHEM": "YES", "OBJ_DATA": "NO", "TLIST": "2451545.0,2460409.25",
              "QUANTITIES": "31", "CSV_FORMAT": "YES", "ANG_FORMAT": "DEG", "EXTRA_PREC": "YES"}
    query = urlencode({key: value if key == "format" else "'" + value + "'" for key, value in params.items()})
    url = "https://ssd.jpl.nasa.gov/api/horizons.api?" + query
    with urlopen(Request(url, headers={"User-Agent": "OpenFate-Horizons-Reference"}), timeout=40) as response:
        raw = json.load(response)["result"]
    rows = list(csv.reader(raw.split("$$SOE")[1].split("$$EOE")[0].strip().splitlines()))
    if len(rows) != 2:
        raise ValueError(name + " expected two reference rows")
    for epoch, row in zip(epochs, rows):
        if row[0].strip()[:4] != epoch[:4]:
            raise ValueError("Unexpected reference epoch")
        records[epoch][name] = {"longitude": float(row[3]), "latitude": float(row[4])}
reference = {"source": "NASA/JPL Horizons, observer 500@399, quantity 31, apparent ecliptic of date",
             "targets": bodies, "epochs": records}
path = Path(__file__).resolve().parents[1] / "data" / "horizons-reference.json"
path.write_text(json.dumps(reference, indent=2) + "\n", encoding="utf-8")
