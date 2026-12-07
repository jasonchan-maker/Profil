#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Trigonometrische Höhenbestimmung  –  nach Skript "Angewandte Vermessung" (Prof. Dr. Knoblach), Kapitel 2

Tabs:
  1. Höhenanschluss      Gl. 2.36 / 2.37   (Nivellierlatte auf Höhenfestpunkt)
  2. Einseitig           Gl. 2.3 - 2.6, 2.11, 2.12
  3. Gegenseitig         Gl. 2.14 - 2.17   (Zenitwinkel zum Objektivmittelpunkt)
  4. Gegenseitig streng  Gl. 2.25, 2.31    (gemeinsame Basis / aufgesetzter Reflektor)

Eingaben:
  * Winkel in gon, Dezimalkomma oder Dezimalpunkt, Leerzeichen als Gruppierung erlaubt (79,538 18)
  * Mehrere Werte (z. B. mehrere Sätze) mit Semikolon trennen:  79,53818; 79,53879
  * Zenitwinkel: 1. Lage und 2. Lage eintragen -> Reduktion z = (zI - zII + 400)/2
    (nur 1. Lage eintragen = keine Reduktion)

Start:  python trig_hoehenbestimmung.py      (benötigt nur Python 3 mit tkinter)
"""

import math
import tkinter as tk
from tkinter import ttk, messagebox

R_ERDE = 6371000.0           # m, Erdradius laut Skript
GON = math.pi / 200.0        # gon -> rad


# ----------------------------------------------------------------------------
#  Hilfsfunktionen
# ----------------------------------------------------------------------------
def fmt(x, n=4):
    """Zahl mit Dezimalkomma formatieren."""
    return f"{x:.{n}f}".replace(".", ",")


def cot(g):
    return 1.0 / math.tan(g * GON)


def sin_g(g):
    return math.sin(g * GON)


def cos_g(g):
    return math.cos(g * GON)


def parse_list(text):
    """'79,538 18; 79,538 79' -> [79.53818, 79.53879]"""
    out = []
    for part in text.split(";"):
        part = part.strip().replace(" ", "").replace(",", ".")
        if part:
            out.append(float(part))
    return out


def get_num(text, name, default=None):
    vals = parse_list(text)
    if not vals:
        if default is not None:
            return default
        raise ValueError(f"Bitte '{name}' eingeben.")
    return sum(vals) / len(vals)


def get_zenit(t1, t2, name):
    """Zenitwinkel aus 1. und 2. Lage reduzieren: z = (zI - zII + 400)/2, bei mehreren Sätzen gemittelt."""
    l1, l2 = parse_list(t1), parse_list(t2)
    if not l1:
        raise ValueError(f"Bitte Zenitwinkel '{name}' (mindestens 1. Lage) eingeben.")
    if not l2:
        return sum(l1) / len(l1)
    if len(l1) != len(l2):
        raise ValueError(f"'{name}': Anzahl Werte in 1. und 2. Lage muss gleich sein.")
    zs = [(a - b + 400.0) / 2.0 for a, b in zip(l1, l2)]
    return sum(zs) / len(zs)


# ----------------------------------------------------------------------------
#  Rechenkerne (reine Funktionen)
# ----------------------------------------------------------------------------
def calc_hoehenanschluss(rows):
    """rows = [(Ablesung I_i [m], z_i [gon]), ...]  ->  Text, I_A
    Gl. 2.37: d = (I1 - I4)/(cot z1 - cot z4), Kontrolle (I2 - I3)/(cot z2 - cot z3)
    Gl. 2.36: I_A = I_i - d * cot z_i"""
    n = len(rows)
    if n < 2:
        raise ValueError("Mindestens 2 Lattenablesungen nötig.")
    lines = ["Reduzierte Zenitwinkel:"]
    for i, (Ii, zi) in enumerate(rows, 1):
        lines.append(f"  z{i} = {fmt(zi, 5)} gon   (Ablesung {fmt(Ii, 3)} m)")
    ds = []
    lines.append("\nHorizontaldistanz Tachymeter - Latte (Gl. 2.37):")
    for i in range(n // 2):
        a, b = rows[i], rows[n - 1 - i]
        d = (a[0] - b[0]) / (cot(a[1]) - cot(b[1]))
        ds.append(d)
        tag = "" if i == 0 else "  (Kontrolle)"
        lines.append(f"  d = (I{i+1} - I{n-i}) / (cot z{i+1} - cot z{n-i}) = {fmt(d, 3)} m{tag}")
    dm = sum(ds) / len(ds)
    lines.append(f"  Mittel d = {fmt(dm, 3)} m")
    lines.append("\nInstrumentenhöhe I = I_i - d * cot z_i (Gl. 2.36):")
    IAs = []
    for i, (Ii, zi) in enumerate(rows, 1):
        v = Ii - dm * cot(zi)
        IAs.append(v)
        lines.append(f"  I{i} = {fmt(v, 4)} m")
    Im = sum(IAs) / len(IAs)
    lines.append(f"\n>>> Instrumentenhöhe I = {fmt(Im, 4)} m")
    return "\n".join(lines), Im


def calc_einseitig(HA, mode, dist, z, I, S, kappa, R):
    """Gl. 2.3 - 2.6, 2.11:  HB = HA + dhor*cot z + kE - kR + I - S"""
    if mode == "ds":
        ds = dist
        d = ds * sin_g(z)
    else:
        d = dist
        ds = d / sin_g(z)
    dh = d * cot(z)
    kE = d * d / (2 * R)
    kR = kappa * kE
    dH = dh + kE - kR + I - S
    HB = HA + dH
    L = []
    L.append(f"Zenitwinkel z           = {fmt(z, 5)} gon")
    L.append(f"Schrägdistanz ds        = {fmt(ds, 3)} m")
    L.append(f"Horizontaldistanz dhor  = {fmt(d, 4)} m   (dhor = ds * sin z)")
    if d <= 150:
        L.append("  Hinweis: dhor <= 150 m - Erdkrümmung/Refraktion laut Skript meist vernachlässigbar.")
    L.append("")
    L.append(f"dhor * cot z            = {fmt(dh, 4)} m               (Gl. 2.2)")
    L.append(f"kE = dhor²/(2R)         = {fmt(kE, 4)} m               (Gl. 2.6)")
    L.append(f"kR = κ * dhor²/(2R)     = {fmt(kR, 4)} m   mit κ = {fmt(kappa, 3)} (Gl. 2.11)")
    L.append(f"I - S                   = {fmt(I - S, 4)} m")
    L.append("")
    L.append(f">>> Höhenunterschied ΔH = dhor*cot z + kE - kR + I - S = {fmt(dH, 4)} m")
    L.append(f">>> Höhe HB = HA + ΔH = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HB, 4)} m   (Gl. 2.5)")
    L.append("")
    L.append("Achtung: Ohne bekanntes κ sind einseitige Höhenübertragungen über längere Distanzen")
    L.append("systematisch verfälscht (Skript S. 38).")
    return "\n".join(L)


def calc_gegenseitig(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, R, kappa_einseitig=0.13):
    """Gl. 2.12 - 2.17 (Zenitwinkel zum Objektivmittelpunkt der Gegenstation)."""
    dA = dsA * sin_g(zA)
    dB = dsB * sin_g(zB)
    d = (dA + dB) / 2.0
    L = []
    L.append("Zenitwinkel (reduziert):")
    L.append(f"  zA = {fmt(zA, 5)} gon     zB = {fmt(zB, 5)} gon")
    L.append("\nHorizontaldistanzen dhor = ds * sin z:")
    L.append(f"  dhor,A→B = {fmt(dA, 4)} m")
    L.append(f"  dhor,B→A = {fmt(dB, 4)} m")
    L.append(f"  Mittel   = {fmt(d, 4)} m")

    # Gl. 2.14 (allgemein mit I und S), bei I=S entspricht das Gl. 2.15
    dH = 0.5 * (d * (cot(zA) - cot(zB)) + (IA - IB) + (SA - SB))
    L.append("\nHöhenunterschied A→B (Gl. 2.14 bzw. 2.15):")
    L.append("  ΔH = ½ * [dhor*(cot zA - cot zB) + (IA - IB) + (SA - SB)]")
    L.append(f"     = {fmt(dH, 4)} m")

    # Gl. 2.17
    kappa = 1.0 - (zA + zB - 200.0) * math.pi / 200.0 * R / d
    L.append("\nRefraktionskoeffizient (Gl. 2.17):")
    L.append("  κ = 1 - (zA + zB - 200 gon) * π/200 * R/dhor")
    L.append(f"    = {fmt(kappa, 3)}")
    if kappa > 1.0 or kappa < -1.0:
        L.append("  Hinweis: |κ| > 1 ist physikalisch unplausibel - bei kurzen/steilen Visuren ist die")
        L.append("  Näherung (Gl. 2.17) ungenau, ggf. Tab 'Gegenseitig streng' verwenden.")

    # einseitig mit Standardwert
    kE = d * d / (2 * R)
    hin = d * cot(zA) + kE * (1 - kappa_einseitig) + IA - SB
    rueck = d * cot(zB) + kE * (1 - kappa_einseitig) + IB - SA
    L.append(f"\nZum Vergleich: einseitig von A mit Standard-κ = {fmt(kappa_einseitig, 2)} (Gl. 2.12):")
    L.append(f"  ΔH_hin  = {fmt(hin, 4)} m")
    L.append(f"Einseitig von B (Gl. 2.13), Vorzeichen gedreht (B→A → A→B):")
    L.append(f"  -ΔH_rück = {fmt(-rueck, 4)} m")
    L.append(f"Differenz einseitig (von A) - gegenseitig = {fmt(hin - dH, 4)} m")

    L.append("")
    L.append(f">>> ΔH_AB (gegenseitig) = {fmt(dH, 4)} m")
    L.append(f">>> κ                   = {fmt(kappa, 3)}")
    if HA is not None:
        L.append(f">>> HB = HA + ΔH_AB = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HA + dH, 4)} m")
    return "\n".join(L)


def dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa, R):
    """Gl. 2.25"""
    dh1 = SA - IA
    dh2 = SB - IB
    t1 = 0.5 * (dh1 - dh2 + dsA * cos_g(zA) - dsB * cos_g(zB))
    t2 = (1 - kappa) / (4 * R) * (dsA ** 2 * sin_g(zA) ** 2 - dsB ** 2 * sin_g(zB) ** 2)
    return IA - IB + t1 + t2


def kappa_streng(dH, dsA, dsB, zA, zB, IA, SA, IB, SB, R):
    """Gl. 2.31 (arccos jeweils in rad, zA/zB in gon)"""
    zAg = math.acos((dH - IA + SB) / dsA)
    zBg = math.acos((-dH - IB + SA) / dsB)
    dz = (zA + zB) * GON - (zAg + zBg)          # rad, Gl. 2.28
    return 1.0 - dz * R / (dsA * sin_g(zA)), zAg / GON, zBg / GON


def calc_streng(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, kappa0, R):
    """Gl. 2.25 + 2.31, inkl. Iteration von κ."""
    L = []
    L.append("Eingangsgrößen:")
    L.append(f"  ds,A = {fmt(dsA, 3)} m   ds,B = {fmt(dsB, 3)} m")
    L.append(f"  zA = {fmt(zA, 5)} gon   zB = {fmt(zB, 5)} gon")
    L.append(f"  IA = {fmt(IA, 4)} m  SA = {fmt(SA, 4)} m  (Δh1 = SA - IA = {fmt(SA - IA, 4)} m)")
    L.append(f"  IB = {fmt(IB, 4)} m  SB = {fmt(SB, 4)} m  (Δh2 = SB - IB = {fmt(SB - IB, 4)} m)")

    dH0 = dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa0, R)
    k0, zAg, zBg = kappa_streng(dH0, dsA, dsB, zA, zB, IA, SA, IB, SB, R)
    L.append(f"\n1) Mit festem κ = {fmt(kappa0, 3)} (Gl. 2.25):")
    L.append(f"   ΔH = {fmt(dH0, 4)} m")
    L.append("2) Refraktionskoeffizient aus Messung (Gl. 2.31) mit diesem ΔH:")
    L.append(f"   zA,geo = {fmt(zAg, 5)} gon   zB,geo = {fmt(zBg, 5)} gon")
    L.append(f"   Δz = zA + zB - (zA,geo + zB,geo) = {fmt(zA + zB - zAg - zBg, 5)} gon")
    L.append(f"   κ = {fmt(k0, 3)}")

    # Iteration: κ in 2.25 == κ aus 2.31
    kappa = kappa0
    n_it = 0
    dH = dH0
    kn = k0
    for n_it in range(1, 101):
        dH = dH_streng(dsA, dsB, zA, zB, IA, SA, IB, SB, kappa, R)
        kn, _, _ = kappa_streng(dH, dsA, dsB, zA, zB, IA, SA, IB, SB, R)
        if abs(kn - kappa) < 1e-9:
            kappa = kn
            break
        kappa = kn
    L.append(f"\n3) Iteration (κ in Gl. 2.25 = κ aus Gl. 2.31): {n_it} Durchläufe")
    L.append(f"   ΔH = {fmt(dH, 4)} m     κ = {fmt(kappa, 3)}")
    L.append(f"   Einfluss der Iteration auf ΔH: {fmt((dH - dH0) * 1000, 3)} mm")

    L.append("")
    L.append(f">>> ΔH_AB (iteriert) = {fmt(dH, 4)} m")
    L.append(f">>> κ    (iteriert)  = {fmt(kappa, 3)}")
    if HA is not None:
        L.append(f">>> HB = HA + ΔH_AB = {fmt(HA, 3)} + {fmt(dH, 4)} = {fmt(HA + dH, 4)} m")
    return "\n".join(L)


# ----------------------------------------------------------------------------
#  GUI
# ----------------------------------------------------------------------------
class OutputBox(ttk.Frame):
    def __init__(self, master, height=18):
        super().__init__(master)
        self.text = tk.Text(self, height=height, font=("Courier New", 10), wrap="none")
        sb = ttk.Scrollbar(self, command=self.text.yview)
        self.text.configure(yscrollcommand=sb.set)
        self.text.pack(side="left", fill="both", expand=True)
        sb.pack(side="right", fill="y")
        self.text.tag_configure("res", font=("Courier New", 10, "bold"), foreground="#0b5394")

    def set(self, s):
        self.text.configure(state="normal")
        self.text.delete("1.0", "end")
        for line in s.split("\n"):
            tag = "res" if line.startswith(">>>") else ""
            self.text.insert("end", line + "\n", tag)
        self.text.configure(state="disabled")


def add_entry(parent, row, label, var, unit="", width=30, col=0):
    ttk.Label(parent, text=label).grid(row=row, column=col, sticky="w", padx=4, pady=2)
    ttk.Entry(parent, textvariable=var, width=width).grid(row=row, column=col + 1, sticky="we", padx=4, pady=2)
    if unit:
        ttk.Label(parent, text=unit, foreground="#666").grid(row=row, column=col + 2, sticky="w")


class App:
    def __init__(self, root):
        self.root = root
        root.title("Trigonometrische Höhenbestimmung – Angewandte Vermessung")
        root.geometry("900x860")

        V = tk.StringVar
        # gemeinsame Variablen (in Tab 3 und 4 verwendet)
        self.HA = V()
        self.IA, self.SA, self.IB, self.SB = V(), V(), V(), V()
        self.R = V(value="6371000")

        nb = ttk.Notebook(root)
        nb.pack(fill="both", expand=True, padx=6, pady=6)

        self.build_anschluss(nb)
        self.build_einseitig(nb)
        self.build_gegenseitig(nb)
        self.build_streng(nb)

        bar = ttk.Frame(root)
        bar.pack(fill="x", padx=6, pady=(0, 6))
        ttk.Button(bar, text="Beispiel Rechenübung 2.5 laden", command=self.load_example).pack(side="left")
        ttk.Label(bar, text="  Erdradius R [m]:").pack(side="left")
        ttk.Entry(bar, textvariable=self.R, width=10).pack(side="left")

    # ---------- Tab 1: Höhenanschluss ----------
    def build_anschluss(self, nb):
        tab = ttk.Frame(nb)
        nb.add(tab, text="1  Höhenanschluss")
        ttk.Label(tab, wraplength=840, justify="left",
                  text="Instrumentenhöhe I über Höhenfestpunkt aus Zenitwinkeln zu den Ablesungen einer "
                       "Nivellierlatte (Gl. 2.36/2.37). Bis zu 4 Ablesungen, Zeilen dürfen leer bleiben; "
                       "Ablesung 1 = höchste ... Ablesung 4 = tiefste (wie im Skript). "
                       "Winkel in 1. und 2. Lage.").pack(anchor="w", padx=6, pady=6)

        self.anschluss = []
        for name in ("Standpunkt 1 (A)", "Standpunkt 2 (B)"):
            lf = ttk.LabelFrame(tab, text=name)
            lf.pack(fill="x", padx=6, pady=4)
            for c, h in enumerate(("", "Ablesung I_i [m]", "z 1. Lage [gon]", "z 2. Lage [gon]")):
                ttk.Label(lf, text=h).grid(row=0, column=c, padx=4)
            rows = []
            for i in range(4):
                ttk.Label(lf, text=f"{i+1}").grid(row=i + 1, column=0)
                vs = [tk.StringVar() for _ in range(3)]
                for c, v in enumerate(vs):
                    ttk.Entry(lf, textvariable=v, width=20).grid(row=i + 1, column=c + 1, padx=4, pady=1)
                rows.append(vs)
            res = {"I": None}
            out = OutputBox(lf, height=9)
            btns = ttk.Frame(lf)
            btns.grid(row=5, column=0, columnspan=4, sticky="w", pady=4)
            entry = {"rows": rows, "out": out, "res": res}
            ttk.Button(btns, text="Berechnen",
                       command=lambda e=entry: self.run_anschluss(e)).pack(side="left", padx=4)
            target_I = self.IA if name.startswith("Standpunkt 1") else self.IB
            target_S = self.SA if name.startswith("Standpunkt 1") else self.SB
            ttk.Button(btns, text="I übernehmen (→ Tab 3/4, S = I)",
                       command=lambda e=entry, ti=target_I, ts=target_S: self.take_I(e, ti, ts)
                       ).pack(side="left", padx=4)
            out.grid(row=6, column=0, columnspan=4, sticky="we")
            self.anschluss.append(entry)

    def run_anschluss(self, e):
        try:
            rows = []
            for vi, v1, v2 in e["rows"]:
                if not vi.get().strip():
                    continue
                I = get_num(vi.get(), "Ablesung")
                z = get_zenit(v1.get(), v2.get(), "z")
                rows.append((I, z))
            txt, Im = calc_hoehenanschluss(rows)
            e["res"]["I"] = Im
            e["out"].set(txt)
        except Exception as ex:
            messagebox.showerror("Eingabefehler", str(ex))

    def take_I(self, e, ti, ts):
        if e["res"]["I"] is None:
            self.run_anschluss(e)
        if e["res"]["I"] is not None:
            ti.set(fmt(e["res"]["I"], 4))
            if not ts.get().strip():
                ts.set(fmt(e["res"]["I"], 4))

    # ---------- Tab 2: einseitig ----------
    def build_einseitig(self, nb):
        tab = ttk.Frame(nb)
        nb.add(tab, text="2  Einseitig")
        f = ttk.LabelFrame(tab, text="Eingaben (Standpunkt A → Zielpunkt B)")
        f.pack(fill="x", padx=6, pady=6)
        V = tk.StringVar
        self.e_HA, self.e_dist, self.e_z1, self.e_z2 = V(), V(), V(), V()
        self.e_I, self.e_S, self.e_k = V(), V(), V(value="0,13")
        self.e_mode = V(value="ds")
        add_entry(f, 0, "Höhe Standpunkt HA", self.e_HA, "m (optional)")
        ttk.Radiobutton(f, text="Schrägdistanz ds", variable=self.e_mode, value="ds").grid(row=1, column=0, sticky="w")
        ttk.Radiobutton(f, text="Horizontaldistanz dhor", variable=self.e_mode, value="dhor").grid(row=2, column=0, sticky="w")
        ttk.Entry(f, textvariable=self.e_dist, width=30).grid(row=1, column=1, rowspan=2, sticky="we", padx=4)
        ttk.Label(f, text="m  (mehrere: ;)", foreground="#666").grid(row=1, column=2, rowspan=2, sticky="w")
        add_entry(f, 3, "Zenitwinkel z, 1. Lage", self.e_z1, "gon")
        add_entry(f, 4, "Zenitwinkel z, 2. Lage", self.e_z2, "gon (optional)")
        add_entry(f, 5, "Instrumentenhöhe I", self.e_I, "m")
        add_entry(f, 6, "Zielhöhe S (Reflektor)", self.e_S, "m")
        add_entry(f, 7, "Refraktionskoeffizient κ", self.e_k, "(Standard 0,13)")
        ttk.Button(f, text="Berechnen", command=self.run_einseitig).grid(row=8, column=0, pady=6, sticky="w", padx=4)
        self.out_e = OutputBox(tab, height=22)
        self.out_e.pack(fill="both", expand=True, padx=6, pady=6)

    def run_einseitig(self):
        try:
            R = get_num(self.R.get(), "R", R_ERDE)
            HA = get_num(self.e_HA.get(), "HA", 0.0)
            dist = get_num(self.e_dist.get(), "Distanz")
            z = get_zenit(self.e_z1.get(), self.e_z2.get(), "z")
            I = get_num(self.e_I.get(), "I")
            S = get_num(self.e_S.get(), "S")
            k = get_num(self.e_k.get(), "κ", 0.13)
            self.out_e.set(calc_einseitig(HA, self.e_mode.get(), dist, z, I, S, k, R))
        except Exception as ex:
            messagebox.showerror("Eingabefehler", str(ex))

    # ---------- gemeinsame Eingabeblöcke für Tab 3/4 ----------
    def instrument_block(self, parent, row):
        add_entry(parent, row, "Höhe Standpunkt HA", self.HA, "m (optional)")
        add_entry(parent, row + 1, "Instrumentenhöhe IA", self.IA, "m")
        add_entry(parent, row + 2, "Zielhöhe SA (Reflektor bei A)", self.SA, "m (leer = IA)")
        add_entry(parent, row + 3, "Instrumentenhöhe IB", self.IB, "m")
        add_entry(parent, row + 4, "Zielhöhe SB (Reflektor bei B)", self.SB, "m (leer = IB)")

    def read_IS(self):
        IA = get_num(self.IA.get(), "IA")
        IB = get_num(self.IB.get(), "IB")
        SA = get_num(self.SA.get(), "SA", IA)
        SB = get_num(self.SB.get(), "SB", IB)
        HA = None if not self.HA.get().strip() else get_num(self.HA.get(), "HA")
        return HA, IA, SA, IB, SB

    # ---------- Tab 3: gegenseitig ----------
    def build_gegenseitig(self, nb):
        tab = ttk.Frame(nb)
        nb.add(tab, text="3  Gegenseitig")
        ttk.Label(tab, wraplength=840, justify="left",
                  text="Gegenseitig-gleichzeitige Zenitwinkelmessung, Anzielung des Objektivmittelpunkts "
                       "(Gl. 2.12 - 2.17). Erdkrümmung und Refraktion fallen heraus; κ wird mitbestimmt.").pack(anchor="w", padx=6, pady=6)
        f = ttk.LabelFrame(tab, text="Eingaben")
        f.pack(fill="x", padx=6, pady=4)
        V = tk.StringVar
        self.g = {k: V() for k in ("dsA", "dsB", "zA1", "zA2", "zB1", "zB2")}
        add_entry(f, 0, "Schrägdistanz A→B (ds,1-2)", self.g["dsA"], "m (mehrere: ;)")
        add_entry(f, 1, "Schrägdistanz B→A (ds,2-1)", self.g["dsB"], "m (mehrere: ;)")
        add_entry(f, 2, "zA 1. Lage (Standpunkt A)", self.g["zA1"], "gon (mehrere: ;)")
        add_entry(f, 3, "zA 2. Lage", self.g["zA2"], "gon")
        add_entry(f, 4, "zB 1. Lage (Standpunkt B)", self.g["zB1"], "gon (mehrere: ;)")
        add_entry(f, 5, "zB 2. Lage", self.g["zB2"], "gon")
        self.instrument_block(f, 6)
        ttk.Button(f, text="Berechnen", command=self.run_gegenseitig).grid(row=11, column=0, pady=6, sticky="w", padx=4)
        self.out_g = OutputBox(tab, height=24)
        self.out_g.pack(fill="both", expand=True, padx=6, pady=6)

    def run_gegenseitig(self):
        try:
            R = get_num(self.R.get(), "R", R_ERDE)
            g = self.g
            dsA = get_num(g["dsA"].get(), "ds A→B")
            dsB = get_num(g["dsB"].get(), "ds B→A")
            zA = get_zenit(g["zA1"].get(), g["zA2"].get(), "zA")
            zB = get_zenit(g["zB1"].get(), g["zB2"].get(), "zB")
            HA, IA, SA, IB, SB = self.read_IS()
            self.out_g.set(calc_gegenseitig(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, R))
        except Exception as ex:
            messagebox.showerror("Eingabefehler", str(ex))

    # ---------- Tab 4: streng ----------
    def build_streng(self, nb):
        tab = ttk.Frame(nb)
        nb.add(tab, text="4  Gegenseitig streng")
        ttk.Label(tab, wraplength=840, justify="left",
                  text="Gemeinsame Basis bzw. aufgesetzter Reflektor (Gl. 2.25, 2.31 / 2.34, 2.35): "
                       "unterschiedliche Schrägstrecken ds,A ≠ ds,B und verschiedene I/S erlaubt. "
                       "Bei aufgesetztem Reflektor: S = I + Adapteroffset (z. B. 0,242 m).").pack(anchor="w", padx=6, pady=6)
        f = ttk.LabelFrame(tab, text="Eingaben")
        f.pack(fill="x", padx=6, pady=4)
        V = tk.StringVar
        self.s = {k: V() for k in ("dsA", "dsB", "zA1", "zA2", "zB1", "zB2")}
        self.s_k = V(value="0,13")
        add_entry(f, 0, "Schrägstrecke ds,A (gemessen in A)", self.s["dsA"], "m (mehrere: ;)")
        add_entry(f, 1, "Schrägstrecke ds,B (gemessen in B)", self.s["dsB"], "m (mehrere: ;)")
        add_entry(f, 2, "zA 1. Lage", self.s["zA1"], "gon (mehrere: ;)")
        add_entry(f, 3, "zA 2. Lage", self.s["zA2"], "gon")
        add_entry(f, 4, "zB 1. Lage", self.s["zB1"], "gon (mehrere: ;)")
        add_entry(f, 5, "zB 2. Lage", self.s["zB2"], "gon")
        self.instrument_block(f, 6)
        add_entry(f, 11, "κ Startwert", self.s_k, "(Standard 0,13)")
        ttk.Button(f, text="Berechnen", command=self.run_streng).grid(row=12, column=0, pady=6, sticky="w", padx=4)
        self.out_s = OutputBox(tab, height=22)
        self.out_s.pack(fill="both", expand=True, padx=6, pady=6)

    def run_streng(self):
        try:
            R = get_num(self.R.get(), "R", R_ERDE)
            s = self.s
            dsA = get_num(s["dsA"].get(), "ds,A")
            dsB = get_num(s["dsB"].get(), "ds,B")
            zA = get_zenit(s["zA1"].get(), s["zA2"].get(), "zA")
            zB = get_zenit(s["zB1"].get(), s["zB2"].get(), "zB")
            HA, IA, SA, IB, SB = self.read_IS()
            k0 = get_num(self.s_k.get(), "κ", 0.13)
            self.out_s.set(calc_streng(HA, dsA, dsB, zA, zB, IA, SA, IB, SB, k0, R))
        except Exception as ex:
            messagebox.showerror("Eingabefehler", str(ex))

    # ---------- Beispiel ----------
    def load_example(self):
        ex1 = [("1,1", "98,675 92", "301,310 67"), ("0,9", "99,517 64", "300,468 56"),
               ("0,5", "101,204 55", "298,780 98"), ("0,3", "102,048 43", "297,941 99")]
        ex2 = [("1,4", "98,607 65", "301,384 33"), ("1,3", "99,820 09", "300,171 64"),
               ("1,2", "101,035 35", "298,957 86"), ("1,1", "102,250 43", "297,744 76")]
        for entry, data in zip(self.anschluss, (ex1, ex2)):
            for vs, vals in zip(entry["rows"], data):
                for v, x in zip(vs, vals):
                    v.set(x)
            entry["res"]["I"] = None
        self.run_anschluss(self.anschluss[0])
        self.run_anschluss(self.anschluss[1])
        self.take_I(self.anschluss[0], self.IA, self.SA)
        self.take_I(self.anschluss[1], self.IB, self.SB)
        self.SA.set(self.IA.get())
        self.SB.set(self.IB.get())
        g = self.g
        g["dsA"].set("290,916")
        g["dsB"].set("290,914")
        g["zA1"].set("79,538 18; 79,538 79")
        g["zA2"].set("320,448 42; 320,449 11")
        g["zB1"].set("120,454 91; 120,454 91")
        g["zB2"].set("279,545 13; 279,545 01")
        self.run_gegenseitig()
        # Tab 4 mit gleichen Daten
        for k in g:
            self.s[k].set(g[k].get())


def main():
    root = tk.Tk()
    App(root)
    root.mainloop()


if __name__ == "__main__":
    main()
