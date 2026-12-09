"""Upozornění na české "robotické" fráze v konceptech, dřív než je schválíte.

Podržený (schválený) e-mail už Sellbird nedovolí upravit, a tak se fráze
hlídají u konceptů, které čekají na kontrolu. Koncept dostane v Outboxu štítek
Held a důvod, ale dál jde upravit i schválit: rozhodujete vy. Po opravě textu
štítek v dalším cyklu zmizí.
"""

from __future__ import annotations

import aiosqlite

from innteo_sellbird.pravidla import roboticke_fraze

# Sellbirdův dashboard ukáže důvod u konceptu, když chyba začíná touto
# předponou (state.HELD_FOR_REVIEW).
PREDPONA_SELLBIRD = "held for your review: "
ZNACKA = PREDPONA_SELLBIRD + "INNTEO styl: "


async def oznac_koncepty(db_path: str) -> dict:
    """Označí koncepty s frázemi, odznačí opravené. Vrací počty."""
    oznaceno = odznaceno = 0
    async with aiosqlite.connect(db_path, timeout=30) as db:
        db.row_factory = aiosqlite.Row
        async with db.execute(
            "SELECT id, subject, body, error FROM outbox WHERE status = 'pending_review'") as cur:
            koncepty = [dict(r) for r in await cur.fetchall()]
        for k in koncepty:
            fraze = roboticke_fraze(f"{k['subject'] or ''}\n{k['body'] or ''}")
            chyba = k["error"] or ""
            if fraze:
                nova = ZNACKA + "zní jako robot nebo leták (" + ", ".join(fraze[:3]) + "), upravte text"
                if chyba != nova and (not chyba or chyba.startswith(ZNACKA)):
                    await db.execute("UPDATE outbox SET error = ? WHERE id = ?", (nova, k["id"]))
                    oznaceno += 1
            elif chyba.startswith(ZNACKA):
                await db.execute("UPDATE outbox SET error = '' WHERE id = ?", (k["id"],))
                odznaceno += 1
        await db.commit()
    return {"oznaceno": oznaceno, "odznaceno": odznaceno}
