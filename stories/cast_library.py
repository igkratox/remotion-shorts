# stories/cast_library.py — reusable CreBox cast (use in ANY video)
#
#   from cast_library import pick          # (or: from stories.cast_library import pick)
#   CAST = pick("pickles", "police_officer", "baker")
#
# "Pickles" (the main character / narrator) is the permanent preset `pickles`. Never redefine him.
# All styles/colours below come from the crebox catalog (look.ts). `scale`: 0.55 baby, 0.75 small kid, 1.2 giant.

PEOPLE = {
    # ---- MAIN
    "pickles": "pickles",

    # ---- VILLAIN (attach <VillainGear/> from src/characters/VillainGear.tsx in code)
    "dr_doom": {"extends": "dad", "skin": "light", "scale": 1.1,
                   "hair": {"style": "none", "color": "black"},
                   "top": {"style": "tshirt", "color": "charcoal", "sleeves": "long"},
                   "bottom": {"style": "pants", "color": "black"},
                   "shoes": {"style": "boots", "color": "black"}},

    # ---- LAW & ORDER
    "police_officer": {"extends": "dad", "skin": "medium",
                       "hair": {"style": "buzz", "color": "black"},
                       "top": {"style": "uniform", "color": "navy", "secondary": "lightGray", "sleeves": "long"},
                       "bottom": {"style": "pants", "color": "navy"},
                       "shoes": {"style": "boots", "color": "black"},
                       "accessories": [{"type": "cap", "color": "navy"}]},
    "police_chief": {"extends": "grandpa", "skin": "light", "scale": 1.1,
                     "hair": {"style": "sidePart", "color": "gray"}, "facialHair": "mustache", "facialHairColor": "gray",
                     "top": {"style": "uniform", "color": "navy", "secondary": "gold", "sleeves": "long"},
                     "bottom": {"style": "pants", "color": "navy"},
                     "shoes": {"style": "formal", "color": "black"},
                     "accessories": [{"type": "cap", "color": "navy"}, "sunglasses"]},
    "police_woman": {"extends": "real_mom", "skin": "brown",
                     "hair": {"style": "ponytail", "color": "black"},
                     "top": {"style": "uniform", "color": "navy", "secondary": "lightGray", "sleeves": "long"},
                     "bottom": {"style": "pants", "color": "navy"},
                     "shoes": {"style": "boots", "color": "black"},
                     "accessories": [{"type": "cap", "color": "navy"}]},
    "firefighter": {"extends": "dad", "skin": "tan", "facialHair": "stubble",
                    "hair": {"style": "buzz", "color": "darkBrown"},
                    "top": {"style": "jacket", "color": "red", "secondary": "yellow", "sleeves": "long"},
                    "bottom": {"style": "pants", "color": "charcoal"},
                    "shoes": {"style": "boots", "color": "black"},
                    "accessories": [{"type": "cap", "color": "red"}]},

    # ---- MONEY & FOOD
    "banker": {"extends": "dad", "skin": "fair",
               "hair": {"style": "slickBack", "color": "black"},
               "top": {"style": "suit", "color": "gray", "secondary": "red", "sleeves": "long"},
               "bottom": {"style": "pants", "color": "gray"},
               "shoes": {"style": "formal", "color": "black"},
               "accessories": ["glasses"]},
    "baker": {"extends": "dad", "skin": "light", "scale": 1.05,
              "hair": {"style": "curly", "color": "lightBrown"}, "facialHair": "mustache", "facialHairColor": "lightBrown",
              "top": {"style": "polo", "color": "white", "sleeves": "short"},
              "bottom": {"style": "pants", "color": "khaki"},
              "shoes": {"style": "sneakers", "color": "white"},
              "accessories": [{"type": "cap", "color": "white"}]},
    "chef": {"extends": "dad", "skin": "medium", "facialHair": "mustache", "facialHairColor": "black",
             "hair": {"style": "buzz", "color": "black"},
             "top": {"style": "jacket", "color": "white", "secondary": "white", "sleeves": "long"},
             "bottom": {"style": "pants", "color": "charcoal"},
             "shoes": {"style": "sneakers", "color": "black"},
             "accessories": [{"type": "cap", "color": "white"}]},
    "cashier_woman": {"extends": "real_mom", "skin": "light",
                      "hair": {"style": "ponytail", "color": "auburn"},
                      "top": {"style": "polo", "color": "red", "sleeves": "short"},
                      "bottom": {"style": "pants", "color": "black"},
                      "shoes": {"style": "sneakers", "color": "white"}},
    "shopkeeper_woman": {"extends": "real_mom", "skin": "fair",
                         "hair": {"style": "bob", "color": "brown"},
                         "top": {"style": "blouse", "color": "pink", "sleeves": "long"},
                         "bottom": {"style": "skirt", "color": "navy"},
                         "shoes": {"style": "formal", "color": "black"}},

    # ---- HEALTH & SCIENCE
    "doctor": {"extends": "dad", "skin": "tan",
               "hair": {"style": "sidePart", "color": "black"},
               "top": {"style": "vest", "color": "white", "sleeves": "long"},
               "bottom": {"style": "pants", "color": "teal"},
               "shoes": {"style": "sneakers", "color": "white"},
               "accessories": ["glasses"]},
    "nurse": {"extends": "real_mom", "skin": "medium",
              "hair": {"style": "bun", "color": "darkBrown"},
              "top": {"style": "blouse", "color": "sky", "sleeves": "short"},
              "bottom": {"style": "pants", "color": "white"},
              "shoes": {"style": "sneakers", "color": "white"}},
    "scientist": {"extends": "dad", "skin": "fair",
                  "hair": {"style": "curly", "color": "white"},
                  "top": {"style": "blouse", "color": "white", "sleeves": "long"},
                  "bottom": {"style": "pants", "color": "gray"},
                  "shoes": {"style": "formal", "color": "black"},
                  "accessories": ["glasses"]},

    # ---- WORKERS
    "mailman": {"extends": "dad", "skin": "brown",
                "hair": {"style": "buzz", "color": "black"},
                "top": {"style": "polo", "color": "sky", "sleeves": "short"},
                "bottom": {"style": "shorts", "color": "navy"},
                "shoes": {"style": "sneakers", "color": "navy"},
                "accessories": [{"type": "cap", "color": "navy"}]},   # give him prop "backpack" as the mail bag
    "construction_worker": {"extends": "dad", "skin": "tan", "facialHair": "stubble",
                            "hair": {"style": "buzz", "color": "darkBrown"},
                            "top": {"style": "vest", "color": "orange", "sleeves": "short"},
                            "bottom": {"style": "jeans", "color": "denim"},
                            "shoes": {"style": "boots", "color": "brown"},
                            "accessories": [{"type": "cap", "color": "yellow"}]},
    "farmer": {"extends": "grandpa", "skin": "medium", "facialHair": "beard", "facialHairColor": "brown",
               "top": {"style": "plaid", "color": "red", "sleeves": "long"},
               "bottom": {"style": "jeans", "color": "denim"},
               "shoes": {"style": "boots", "color": "brown"},
               "accessories": ["strawHat"]},
    "mechanic": {"extends": "dad", "skin": "light",
                 "hair": {"style": "messyFringe", "color": "brown"},
                 "top": {"style": "jacket", "color": "blue", "secondary": "white", "sleeves": "long"},
                 "bottom": {"style": "jeans", "color": "darkDenim"},
                 "shoes": {"style": "boots", "color": "black"},
                 "accessories": ["backwardsCap"]},
    "barber": {"extends": "dad", "skin": "dark", "facialHair": "beard", "facialHairColor": "black",
               "hair": {"style": "slickBack", "color": "black"},
               "top": {"style": "vest", "color": "black", "sleeves": "long"},
               "bottom": {"style": "pants", "color": "charcoal"},
               "shoes": {"style": "formal", "color": "black"},
               "accessories": ["sunglasses"]},

    # ---- LEADERS & TEACHERS
    "mayor": {"extends": "grandpa", "skin": "light", "scale": 1.15,
              "hair": {"style": "sidePart", "color": "gray"}, "facialHair": "mustache", "facialHairColor": "gray",
              "top": {"style": "suit", "color": "purple", "secondary": "gold", "sleeves": "long"},
              "bottom": {"style": "pants", "color": "black"},
              "shoes": {"style": "formal", "color": "black"}},
    "teacher_woman": "teacher_woman",
    "teacher_man": "teacher_man",

    # ---- ALL AGES
    "grandma": "grandma",
    "grandpa": "grandpa",
    "kid_gamer": {"extends": "kid_boy", "scale": 0.8,
                  "hair": {"style": "messyFringe", "color": "blonde"},
                  "top": {"style": "hoodie", "color": "orange", "secondary": "white", "sleeves": "long"},
                  "bottom": {"style": "shorts", "color": "denim"},
                  "accessories": ["headphones"]},
    "teen_gamer_girl": {"extends": "teen_girl",
                        "hair": {"style": "pigtails", "color": "pink"},
                        "top": {"style": "hoodie", "color": "lavender", "secondary": "white", "sleeves": "long"},
                        "accessories": ["headphones"], "blush": True},
    "baby": {"extends": "kid_girl", "scale": 0.55,
             "hair": {"style": "pigtails", "color": "lightBrown"}, "blush": True},
}


def pick(*names):
    """CAST = pick("pickles", "banker", ...)  -> only the people this video uses"""
    return {n: PEOPLE[n] for n in names}
