type ProteinLoadout =
  | "default_beef"
  | "oxtail_pho"
  | "round_steak_pho"
  | "dual_wield_illegal";

type BrothRank = "mid" | "good" | "ancestral_memory";
type EmotionalState = "fine" | "healing" | "seeing_god";

class PhoViolation extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PhoViolation";
  }
}

async function instantiatePho(loadout: ProteinLoadout): Promise<void> {
  const pot = new Cauldron();
  const bowl = new Bowl({ alignment: "lawful_broth" });
  const soul = new HumanSoul({ status: "fine" as EmotionalState });

  const aromatics = [char("onion"), char("ginger", { until: "concerning" })];
  const spices = toastAll([
    "star anise",
    "cinnamon stick",
    "cloves",
    "coriander seeds",
    "fennel seeds",
    "cardamom pods"
  ], { until: "the apartment smells like somebody's grandmother is casting spells" });

  pot.add("beef bones");
  pot.add("water");
  pot.flashBoil();
  pot.dumpAll("bone crimes");
  pot.rinse("evidence");

  pot.add("beef bones");
  pot.add("fresh water");
  pot.add(aromatics);
  pot.add(spices);
  pot.add("fish sauce");
  pot.add("salt");
  pot.add("rock sugar");

  switch (loadout) {
    case "oxtail_pho":
      pot.add("ox tail", { quantity: "financially irresponsible" });
      pot.annotate("// broth now has 4K ultra HD beef physics");
      break;

    case "round_steak_pho":
      bowl.reserve(
        slice("round steak", {
          thickness: "printer paper",
          againstGrain: true,
          purpose: "flash-cook on contact"
        })
      );
      bowl.annotate("// this meat is so thin it has no legal dimensions");
      break;

    case "dual_wield_illegal":
      pot.add("ox tail", { quantity: "yes" });
      bowl.reserve(
        slice("round steak", {
          thickness: "quantum",
          againstGrain: true,
          purpose: "maximum drama"
        })
      );
      bowl.annotate("// both oxtail pho and round steak pho loaded simultaneously");
      break;

    default:
      pot.add("brisket");
  }

  for (let hour = 1; hour <= 8; hour++) {
    pot.simmer({ heat: "forbidden_gentle" });
    pot.skim("foam");
    pot.skim("doubt");
    pot.skim("negative energy");
    consultAncestor({ hour, comments: ["needs more time", "you are still unworthy"] });
  }

  const broth = pot
    .strain()
    .seasonUntil((sip): BrothRank =>
      sip.causesImmediateSilence() ? "ancestral_memory" : "mid"
    );

  if (broth !== "ancestral_memory") {
    throw new PhoViolation("broth failed the soul check");
  }

  const noodles = hydrate("rice noodles", {
    until: "slippery enough to slap God"
  });

  bowl.install(noodles);

  if (loadout === "oxtail_pho" || loadout === "dual_wield_illegal") {
    bowl.install(
      extract("ox tail", {
        from: pot,
        status: "tender enough to end family feuds"
      })
    );
  }

  if (loadout === "round_steak_pho" || loadout === "dual_wield_illegal") {
    bowl.install(
      bowl.consumeReserved("round steak", {
        method: "surface_of_the_sun_broth"
      })
    );
  }

  bowl.install([
    "bean sprouts",
    "thai basil",
    "cilantro",
    "green onions",
    "white onion",
    "lime wedges",
    "jalapeno slices"
  ]);

  bowl.deploy(
    pot.broth({
      temperature: "molten",
      effect: "instantly cooks round steak and repairs unresolved trauma"
    })
  );

  bowl.mountCondiments({
    hoisin: "optional",
    sriracha: "politically sensitive",
    judgmentFromElders: true
  });

  while (!bowl.empty()) {
    performSlurp({
      volume: "obnoxious",
      dignity: -40,
      shirtSafety: false
    });

    soul.status = upgrade<EmotionalState>(soul.status, "healing");

    if (detect("oxtail")) {
      whisper("oh this is crazy");
    }

    if (detect("round steak")) {
      nodRespectfully();
      pretendYouUnderstoodTheAssignmentAllAlong();
    }

    if (bowl.noodles() < 0.15) {
      triggerExistentialCrisis("there is not enough pho left");
    }

    consumeNextBite();
  }

  soul.status = "seeing_god";

  console.log({
    result: "pho.exe completed",
    variant: loadout,
    broth: "ancestral_memory",
    soul: soul.status
  });
}

void instantiatePho("dual_wield_illegal").catch(err => {
  console.error("catastrophic noodle failure:", err);
  revertTo("instant ramen");
});