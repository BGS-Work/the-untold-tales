
// Select the elements of the book

const sceneTitle = document.getElementById("scene-title");
const storyText = document.getElementById("story-text");
const storyImage = document.getElementById("story-image");

const choiceOne = document.getElementById("choice-one");
const choiceTwo = document.getElementById("choice-two");
const restartButton = document.getElementById("restart-button");

// Keep track of the current scene

let currentScene = "start";

// Opening scene

function startGame() {

    currentScene = "start";

    sceneTitle.textContent = "Baker Street";

    storyText.textContent =
        "You stand in front of a small apartment on a busy street labeled 221B. At the corner of the street is a sign reading Baker Street. The heavy metal knocker catches your attention. Do you knock?";

    storyImage.src = "images/door.jpg";
    storyImage.alt = "The entrance to 221B Baker Street";

    choiceOne.textContent = "Knock";
    choiceTwo.textContent = "Walk Away";

    choiceOne.classList.remove("hidden");
    choiceTwo.classList.remove("hidden");

}

// The player knocks on the door

function knock() {

    currentScene = "knock";

    sceneTitle.textContent = "A Warm Welcome";

    storyText.textContent =
        "You enter, and a kind old woman offers to take you up the stairs. Do you accept her offer?";

    storyImage.src = "images/hudson.jpg";
    storyImage.alt = "Mrs. Hudson standing outside 221B";

    choiceOne.textContent = "Accept Her Offer";
    choiceTwo.textContent = "Decline Her Offer";

}

// The player walks away

function dontKnock() {

    sceneTitle.textContent = "A Terrible Mistake";

    storyText.textContent =
        "You turn around and walk away. You go home, not realizing how big a mistake you made until you hear someone break in that night. If only you had told a consulting detective about all the strange happenings recently.\n\nThe End.";

    storyImage.src = "images/ending.webp";
    storyImage.alt = "A lone figure on a dark London street";

    choiceOne.classList.add("hidden");
    choiceTwo.classList.add("hidden");

}

// The player refuses Mrs. Hudson's offer

function dontAcceptOffer() {

    currentScene = "decline";

    sceneTitle.textContent = "An Insistent Landlady";

    storyText.textContent =
        "She swats at you and scolds you lightly. 'Nonsense! These men are the best at what they do, despite what horrible renters they are. You must go up and see them!' She then shuffles you up the stairs anyway.";

    storyImage.src = "images/hudson.jpg";
    storyImage.alt = "Mrs. Hudson standing outside 221B";

    choiceOne.textContent = "Continue Upstairs";
    choiceTwo.classList.add("hidden");

}

// The player meets the detectives

function acceptOffer() {

    currentScene = "meet";

    sceneTitle.textContent = "The Consulting Detective";

    storyText.textContent =
        "She guides you up the stairs and into a rather messy room with two funny-looking men. A peculiar-looking hat rests on a nearby desk, and smoke still lingers in the air from an earlier break. These don't look like the professionals you were told you'd find. Do you give them a chance?";

    storyImage.src = "images/detectives.png";
    storyImage.alt = "Two detectives sitting inside their apartment";

    choiceOne.textContent = "Give Them a Chance";
    choiceTwo.textContent = "Leave the Apartment";

    choiceTwo.classList.remove("hidden");

}

// The player leaves the detectives

function dontGiveChance() {

    sceneTitle.textContent = "Never Seen Again";

    storyText.textContent =
        "You can't believe you wasted time on these dimwits. You push past the old woman, hurry downstairs, and storm out onto the street, flagging down a cab. You never make it home. Perhaps a consulting detective could have helped you avoid this fate. You are never seen again.\n\nThe End.";

    storyImage.src = "images/ending.webp";
    storyImage.alt = "A lone figure on a dark London street";

    choiceOne.classList.add("hidden");
    choiceTwo.classList.add("hidden");

}

// The player gives the detectives a chance

function giveChance() {

    sceneTitle.textContent = "A Curious Case";

    storyText.textContent =
        "'Well, well, well. What do we have here?' The dark-haired man turns to you.\n\n" +
        "'Nothing but a waste of time, if I do say so myself. By the looks of the stains on your jeans and the wear of your shirt, you don't make much for work. Bookstore owner, perhaps? For only a couple of years. Inherited it from family. If you're looking for where you left the storage key, try the tea platter on the counter behind the register. Now off you pop! Don't waste my time.'\n\n" +
        "The other man taps his leg with his cane. 'Now, Sherlock, you've turned down clients all day. Give this one a chance. Now, what's your name?'\n\n" +
        "Perhaps coming to 221B was the right decision after all.\n\nThe End.";

    storyImage.src = "images/sherlock.jpg";
    storyImage.alt = "A detective examining evidence inside the apartment";

    choiceOne.classList.add("hidden");
    choiceTwo.classList.add("hidden");

}

// Run the appropriate function when the first button is clicked

choiceOne.addEventListener("click", function () {

    if (currentScene === "start") {
        knock();
    } else if (currentScene === "knock") {
        acceptOffer();
    } else if (currentScene === "decline") {
        acceptOffer();
    } else if (currentScene === "meet") {
        giveChance();
    }

});

// Run the appropriate function when the second button is clicked

choiceTwo.addEventListener("click", function () {

    if (currentScene === "start") {
        dontKnock();
    } else if (currentScene === "knock") {
        dontAcceptOffer();
    } else if (currentScene === "meet") {
        dontGiveChance();
    }

});

// Restart the story when the restart button is clicked

restartButton.addEventListener("click", function () {
    startGame();
});

// Start the story when the page loads

startGame();
