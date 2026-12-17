//all of the questions, designed to be modular if needed. if you want to make a correct answer this is designed to need very little code changes.
// addendum for above, this is mostly because i am lazy and may reuse portions of this code later.
var questionslist = [
    {
        question: "1/10: What type of setting appeals to you the most?",
        options: ["An enchanted realm", "A bustling city", "A tranquil countryside", "A crime-ridden metropolis"],
        answer: ["An enchanted realm", "A bustling city", "A tranquil countryside", "A crime-ridden metropolis"]
    },
    {
        question: "2/10: What do you look for in a book?",
        options: ["Epic world-building", "Heart-pounding action", "Emotional connections", "Intriguing mysteries"],
        answer: ["Epic world-building", "Heart-pounding action", "Emotional connections", "Intriguing mysteries"]
    },
    {
        question: "3/10 What attracts you to a book cover?",
        options: ["Dragons, spaceships, or magical symbols", "Explosions and bold typography", "Soft colors and romantic imagery", "Dark hues and mysterious designs"],
        answer: ["Dragons, spaceships, or magical symbols", "Explosions and bold typography", "Soft colors and romantic imagery", "Dark hues and mysterious designs"]
    },
    {
        question: "4/10: What kind of plot intrigues you the most?",
        options: ["A battle between good and evil", "A thrilling race against time", "A tender love story", "A complex whodunit puzzle"],
        answer: ["A battle between good and evil", "A thrilling race against time", "A tender love story", "A complex whodunit puzzle"]
    },
    {
        question: "5/10: How do you like your main characters?",
        options: ["Unique and otherworldly", "Fearless and adventurous", "Passionate and empathetic", "Intelligent and observant"],
        answer: ["Unique and otherworldly", "Fearless and adventurous", "Passionate and empathetic", "Intelligent and observant"]
    },
    {
        question: "6/10: What's your preferred reading atmosphere?",
        options: ["Enchanting and imaginative", "Energizing and fast-paced", "Cozy and heartwarming", "Suspenseful and mysterious"],
        answer: ["Enchanting and imaginative", "Energizing and fast-paced", "Cozy and heartwarming", "Suspenseful and mysterious"]
    },
    {
        question: "7/10: How do you like your endings?",
        options: ["Open-ended and thought-provoking", "Explosive and adrenaline-pumping", "Happy and uplifting", "Surprising and mind-bending"],
        answer: ["Open-ended and thought-provoking", "Explosive and adrenaline-pumping", "Happy and uplifting", "Surprising and mind-bending"]
    },
    {
        question: "8/10: Which book-to-movie adaptation are you most likely to watch?",
        options: ["A visually stunning fantasy epic", "An action-packed thriller", "A heartwarming romantic drama", "A gripping crime or detective story"],
        answer: ["A visually stunning fantasy epic", "An action-packed thriller", "A heartwarming romantic drama", "A gripping crime or detective story"]
    },
    {
        question: "9/10:What catches your attention when reading book descriptions?",
        options: ["Imaginary worlds and magic", "Danger and adventure", "Love and relationships", "Intrigue and suspense"],
        answer: ["Imaginary worlds and magic", "Danger and adventure", "Love and relationships", "Intrigue and suspense"]
    },
    {//what a stupid final question, there isnt even a no.
        question: "10/10: How do you feel about plot twists?",
        options: ["Absolutely, they keep me on the edge of my seat", "Love them! The more unexpected, the better", "Enjoy them, especially if they enhance the romance", "Can't get enough of them, they make mysteries thrilling"],
        answer: ["Absolutely, they keep me on the edge of my seat", "Love them! The more unexpected, the better", "Enjoy them, especially if they enhance the romance", "Can't get enough of them, they make mysteries thrilling"]
    },
];
//im always afraid of these because it takes genuine hours to remember the phrasing without getting errors. these pull the elements from the index.html to let us set their properties.
var questionhtml = document.getElementById("questiontext");
var optionshtml = document.getElementById("choices");
var answerhtml = document.getElementById("answer");

//this is the variables for the actual preferences, these go up as you make choices.
let currentQuestion = 0;
var fantasy = 0;
var action = 0;
var romance = 0;
var mystery = 0;

//resets everything to zero and shows the splash screen
function startscreen() {
    fantasy = 0;
    action = 0;
    romance = 0;
    mystery = 0;
    currentQuestion =0;
    questiontext.innerHTML = `
        <h1>Reading Personality Quiz</h1>
        <h4>you will take ${questionslist.length} questions to determine your reading personality</h4>
        <h4>the highest number on the list at the end shows what style of book you would most enjoy.</h4>
        <button onclick="showQuestion()">Start Quiz</button>
        `;
};

//this function displays the questions, without it the screen is just empty.  
function showQuestion() {
    var question = questionslist[currentQuestion];
    //innertext modifies the text of an element like p or h1, innerhtml modifies the html within a div. 
    //i miss python, this language sucks.
    questionhtml.innerText = question.question;
  
    //adds buttons for each option, technically modular
    optionshtml.innerHTML = "";
    question.options.forEach(option => {
        var button = document.createElement("button");
        button.innerText = option;
        optionshtml.appendChild(button);
        //appendchild sucks. i barely understand it and its essential to the program.
        //it makes a little sense but i needed 3 hours to understand.
        button.addEventListener("click", selectAnswer);
    });
}
  
//reads the button selected by the player and adds to their personality in the selected area
function selectAnswer(e) {
    //i should have commented on this one while making it, but e.target pulls the selected button mentioned in the above event listener
    var selectedButton = e.target;
    var answer = questionslist[currentQuestion].answer;

    if (selectedButton.innerText == answer[0]) {
        fantasy++;
    }
    else if (selectedButton.innerText == answer[1]) {
        action++;
    }
    else if (selectedButton.innerText == answer[2]) {
        romance++;
    }
    else if (selectedButton.innerText == answer[3]) {
        mystery++;
    };
  
    currentQuestion++;
    //how many comments is too many? i need better professionalism like i used to have. below just determines whether the quiz is over or not
    if (currentQuestion < questionslist.length) {
        showQuestion();
    } else {
        resultdata();
    }
}

function resultdata() {
    var readhead = ""
    var readimg = ""
    var readdesc = ""
    if (fantasy>action && fantasy>romance && fantasy>mystery) {
        readhead = "fantasy"
        readimg = "https://static.wikia.nocookie.net/aesthetics/images/c/cd/Fantasy_World.jpg/revision/latest?cb=20201122150254"
        readimgdesc = "credit to https://aesthetics.fandom.com/wiki/Fantasy"
        readdesc = "you love a good fantasy novel! dragons, magic, towers and castles, you could get lost in another world! you should try stories such as game of thrones or the hobbit!"
    } 
    else if (action>fantasy && action>romance && action>mystery) {
        readhead = "action"
        readimg = "https://bcheights.com/wp-content/uploads/2017/04/isabella-column-online-640x360.jpg"
        readimgdesc = "credit to https://bcheights.com/133374/arts/the-appeal-of-the-action-genre/"
        readdesc = "you would love an action book! heart pounding action and chaotic fights for good are perfect for you to enjoy! you should read a story like jurrassic park or hunger games!"
    }
    else if (romance>fantasy && romance>action && romance>mystery) {
        readhead = "romance"
        readimg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRW46Bh7uMgezy67kzjYCDW2dcCHZACFyt2lR0kNZl4xFIMOP8TY8oJsL0&s=10"
        readimgdesc = "credit to https://www.premiumbeat.com/blog/genre-breakdown-romance-films/"
        readdesc = "you're a romance enjoyer at heart! whether it be cozy love stories or a slow burn romance, you fall for books about people falling for each other! you should read a book like twilight or romeo and juliet!"
    } 
    else if (mystery>fantasy && mystery>action && mystery>romance) {
        readhead = "mystery"
        readimg = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRSDtQvhUxxXKY4Y3qNbpKGKpfUEVMhXXaHRz6hEZnWgA&s=10"
        readimgdesc = "credit to https://commonreader.wustl.edu/the-grand-mystery-of-the-mystery-novel/"
        readdesc = "you would love a good mystery book! from picking up on lies to figuring out a killer, you like to wrack your brain for answers. you should try books like sherlock holmes or murder on the orient express."
    } 
    else {
        readhead = "wildcard"
        readimg = "https://images.squarespace-cdn.com/content/v1/53e031b0e4b09fb957e34b32/1507662464875-GOD1ADBM42OPEGJQB0R7/Choices.jpg"
        readimgdesc = "credit to https://www.petecoaching.com/blog/2017/10/10/too-many-choices-and-my-menu-dilemma"
        readdesc = "you either have equal preference of too many genres or no clear picture, you should try experimenting with various books!"
    }
    showResult(readhead,readimg,readimgdesc,readdesc)
}

function showResult(a,b,c,d) {
    
    //disgusting. multi-line quotation marks. anyways this section literally reads off the stats the user got, giving a list rather than a single answer.
    //i realized that some people may want to see their whole personality rather than an arbitrary end name.
    questiontext.innerHTML = `
        <h1>Personality Quiz Completed!</h1>
        <h4>Your reading preference scores:</h4>
        <p>fantasy: ${fantasy}/${questionslist.length}</p>
        <p>action: ${action}/${questionslist.length}</p>
        <p>romance: ${romance}/${questionslist.length}</p>
        <p>mystery: ${mystery}/${questionslist.length}</p>
        <h4>Your reading preference type: ${a}</h4>
        <img id = "img" src="${b}" alt="${c}">
        <p>${d}</p>
        <button onclick="startscreen()">Restart</button>
        `;
    optionshtml.innerHTML = "";
}
//dont delete this. i mean dont delete any but this turns the program so it is important.
startscreen();
//do professional programs do this where the whole thing hinges on one line at the tail end that just turns it on