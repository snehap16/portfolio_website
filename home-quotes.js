(() => {
    const quotes = [
        "You don’t need the whole map to take the next step.",
        "A slow day can still move your story forward.",
        "Your first draft is allowed to be gloriously unfinished.",
        "Rest is part of the plan, not a detour from it.",
        "Small steps count, even when nobody makes a montage.",
        "You can begin again without explaining the plot twist.",
        "Curiosity is a perfectly respectable place to start.",
        "You are allowed to learn as you go.",
        "Progress doesn’t need a dramatic soundtrack to be real.",
        "One kind decision for yourself is a good start.",
        "The next chapter does not require a perfect outline.",
        "Give yourself the patience you’d give a good friend.",
        "You can be a work in progress and still be wonderful.",
        "Some days, showing up is the whole achievement.",
        "A little courage looks a lot like trying again.",
        "You don’t have to race someone else’s timeline.",
        "A pause can be productive, even without a spreadsheet.",
        "Let today be a page, not a verdict on the whole book.",
        "It’s okay if your best looks different today.",
        "Start messy. Clarity likes to arrive during the process.",
        "You are more than your unfinished to-do list.",
        "A fresh perspective sometimes begins with a glass of water.",
        "You can change direction without calling it failure.",
        "The smallest useful step is still useful.",
        "Not knowing yet is the beginning of learning.",
        "Your ideas deserve room to be imperfect.",
        "Take the break. The world can survive one less browser tab.",
        "It’s okay to build a life that fits you, not a template.",
        "Even a tiny win deserves a little celebration.",
        "You’ve handled unfamiliar chapters before. One page at a time.",
        "Your pace is not a problem to be solved.",
        "A good question can open more doors than a rushed answer.",
        "You’re allowed to ask for help before you’re exhausted.",
        "Keep the dream. Adjust the deadline if you need to.",
        "You don’t need permission to be proud of your effort.",
        "Take a breath. Your inbox is not the boss of your worth.",
        "Some ideas need time to grow roots before they bloom.",
        "You can make a new plan without apologizing to the old one.",
        "A difficult moment is not the whole story.",
        "Keep going gently. There’s no medal for being unkind to yourself.",
        "The blank page is an invitation, not an interrogation.",
        "Your voice is worth making space for.",
        "Not every day needs to be a productivity documentary.",
        "Your next step can be small enough to feel possible.",
        "Being new at something is proof you dared to begin.",
        "There is room to grow without rushing the growing.",
        "Today’s little effort might be tomorrow’s favorite habit.",
        "You can make progress and still take the scenic route.",
        "Try again, but maybe after a snack.",
        "Your idea doesn’t need to be perfect to be worth exploring.",
        "A closed door can make room for a different question.",
        "You are allowed to celebrate a quiet victory.",
        "The learning curve is not a personal attack.",
        "A new morning is another chance, not another deadline.",
        "You don’t need to earn the right to rest.",
        "Sometimes the brave thing is asking for more time.",
        "There’s no shame in looking up the instructions.",
        "You can be uncertain and still take a thoughtful step.",
        "A little kindness can change the tone of a whole day.",
        "Every expert has had a very confusing first day.",
        "You’re not behind; you’re on your own route.",
        "Make space for the things that make you feel like you.",
        "A chapter can be hard and still lead somewhere meaningful.",
        "Give the idea a chance before giving it a deadline.",
        "Progress can be quiet and still be worth noticing.",
        "There is no speed requirement for finding your way.",
        "Your curiosity has carried you this far. Let it keep exploring.",
        "It’s okay to put down what you can’t carry today.",
        "You can edit the plan. That’s what plans are for.",
        "A stumble is a moment, not a permanent address.",
        "The next right thing can be as simple as taking a breath.",
        "You don’t need a flawless morning to have a good day.",
        "A little hope can share a room with uncertainty.",
        "You can keep your ambition and your boundaries.",
        "Starting over is a skill, not a setback.",
        "You’re allowed to make space for joy on an ordinary Tuesday.",
        "Your work matters, but it isn’t the only thing that does.",
        "A kind inner voice is an excellent teammate.",
        "Take the step you can see; the rest can wait.",
        "There’s strength in knowing when to stop and recharge.",
        "A new idea is allowed to arrive with a few rough edges.",
        "You don’t have to solve tomorrow before breakfast.",
        "Keep showing up for the things that make you curious.",
        "You can do meaningful things without doing everything.",
        "The path can be winding and still lead somewhere good.",
        "A good day can begin again at any hour.",
        "Give yourself credit for the things you’ve learned along the way.",
        "Your effort counts, even before the results arrive.",
        "It’s okay to leave room for a pleasant surprise.",
        "You can set something down and pick it up later.",
        "Make a little room for possibility, and maybe for lunch.",
        "Your pace can be steady without being speedy.",
        "A question mark is not the end of the sentence.",
        "Let the first version be a beginning, not a masterpiece.",
        "Every small act of care is a vote for your future self.",
        "There’s no deadline on becoming more yourself.",
        "You can try a different approach without starting from zero.",
        "Good things can take time without taking all your energy.",
        "Even the longest journey has room for a coffee break.",
        "You’re allowed to notice how far you’ve come."
    ];

    const next = document.querySelector("#quote-next");
    const toggle = document.querySelector("#quote-toggle");
    const controls = document.querySelector("#quote-controls");
    const result = document.querySelector("#quote-text");
    const announcement = document.querySelector("#quote-announcement");
    let remaining = [];
    let previous = "";
    let timer = null;

    function showNext(announce = false) {
        if (remaining.length === 0) remaining = [...quotes];
        let index = Math.floor(Math.random() * remaining.length);
        if (remaining.length > 1 && remaining[index] === previous) {
            index = (index + 1) % remaining.length;
        }
        previous = remaining.splice(index, 1)[0];
        result.textContent = previous;
        if (announce) announcement.textContent = previous;
    }

    function startRotation() {
        timer = window.setInterval(showNext, 10000);
        toggle.textContent = "Pause rotation";
    }

    next.addEventListener("click", () => showNext(true));
    toggle.addEventListener("click", () => {
        if (timer === null) {
            startRotation();
        } else {
            window.clearInterval(timer);
            timer = null;
            toggle.textContent = "Resume rotation";
        }
    });

    showNext();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        toggle.textContent = "Start rotation";
    } else {
        startRotation();
    }
    controls.hidden = false;
})();
