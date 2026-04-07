import Pet from "../models/pet.js"

export const getPet = async (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }

    const pet = await Pet.findOne({ owner: req.session.user.id });

    if (!pet) {
        return res.send("Nie masz zwierzątka. Coś poszło nie tak.");
    }

    res.render("pet", { pet });
}

export const interact = async (req, res) => {
    if (!req.session.user) {
        return res.redirect('/auth/login');
    }

    const { action } = req.body;
    const pet = await Pet.findOne({ owner: req.session.user.id });

    if (!pet) {
        return res.send("Zwierzątko nie znalezione.");
    }

    const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

    if (action === 'feed') {
        pet.hunger = clamp(pet.hunger - 20, 0, 100);
        pet.energy = clamp(pet.energy + 5, 0, 100);
        pet.fatigue = clamp(pet.fatigue + 2, 0, 100);
    } else if (action === 'play') {
        pet.hunger = clamp(pet.hunger + 15, 0, 100);
        pet.energy = clamp(pet.energy - 20, 0, 100);
        pet.fatigue = clamp(pet.fatigue + 25, 0, 100);
    } else if (action === 'sleep') {
        pet.fatigue = clamp(pet.fatigue - 50, 0, 100);
        pet.energy = clamp(pet.energy + 40, 0, 100);
        pet.hunger = clamp(pet.hunger + 10, 0, 100);
    }

    await pet.save();
    res.redirect('/pet');
}
