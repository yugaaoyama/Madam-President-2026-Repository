campaignTrail_temp.achievements = {
  "Lyin' Loser" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Ted%20Cruz.png",
        "description" : "Beat Ted Cruz.", // nixon larp
        "cannotBeCheated" : true
    },
    "Dream" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Marco%20Rubio.png",
        "description" : "Beat Marco Rubio.", // nixon larp
        "cannotBeCheated" : true
    },
    "#stronger2gether" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Donald%20Trump.png",
        "description" : "Beat Donald Trump.", // nixon larp
        "cannotBeCheated" : true
    },
    "Government Bullies" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Rand%20Paul.png",
        "description" : "Beat Rand Paul.", // nixon larp
        "cannotBeCheated" : true
    },
    "The Bigger They Are" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Chris%20Christie.png",
        "description" : "Beat Chris Christie.", // nixon larp
        "cannotBeCheated" : true
    },
    "With All Due Respect" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Nikki%20Haley.png",
        "description" : "Beat Nikki Haley.", // nixon larp
        "cannotBeCheated" : true
    },
    "Still Standing" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Larry%20Hogan.png",
        "description" : "Beat Larry Hogan.", // nixon larp
        "cannotBeCheated" : true
    },
    "Ladybugs" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Lindsey%20Graham.png",
        "description" : "Beat Lindsey Graham.", // nixon larp
        "cannotBeCheated" : true
    },
    "The Long Game" : {
        "image" : "https://file.garden/aOp8cCiQ5ho9r5b1/Beat%20Mitch%20McConnell.png",
        "description" : "Beat Mitch McConell.", // nixon larp
        "cannotBeCheated" : true
    },
    "History Obliterates" : {
        "image" : "https://files.catbox.moe/27d8l4.png",
        "description" : "In every picture it paints/It paints me and all my mistakes", // have your legacy ruined by future generations
        "cannotBeCheated" : true
    },
    "Idiot(eque)" : {
        "image" : "https://files.catbox.moe/k8f034.png",
        "description" : "Leave Nothing", // Nuclear War
        "cannotBeCheated" : true
    },
    "...and Tyler Too!" : {
        "image" : "https://files.catbox.moe/qw1a66.png",
        "description" : "Divide by 20", // fucking die
        "cannotBeCheated" : true
    },
    "Bloody Feet" : {
        "image" : "https://files.catbox.moe/bqohv6.png",
        "description" : "Cover the Floor in Sharp Objects", // Win a second term with 400+ evs
        "cannotBeCheated" : true
    },
    "You'd Be In Jail" : {
        "image" : "https://files.catbox.moe/ghnazr.png",
        "description" : "Do the ultimate deplorable justice.", // put Trump in jail
    },
    "Continuation" : {
        "image" : "https://files.catbox.moe/0dcfnv.png",
        "description" : "Kill Very Important People", //Kill alot of children in the middle east
        "cannotBeCheated" : true
    },
    "Eleanor" : {
        "image" : "https://files.catbox.moe/l1ec3h.png",
        "description" : "Accomplish What She Deserved To", // become president as hillary (this happens on q1)
        "cannotBeCheated" : true
    },
    "A Nazarene" : {
        "image" : "https://files.catbox.moe/h0upf3.png",
        "description" : "Take a punch for the greater good", // leave afghanistan even as it detriments you politically
        "cannotBeCheated" : true
    }
  };
if(!campaignTrail_temp.loaded1){

  campaignTrail_temp.election_json = [
    {
        "model": "campaign_trail.election",
        "pk": 20,
        "fields": {
            "year": 2016,
            "display_year": "Madam President",
            "summary": "Wisconsin. Two thousand one hundred thirty-two votes. That was what saved the American experiment from a goose-stepping lunatic.<br><br>But when the dust had settled, the scars of that election never truly healed. Deep down, everyone enjoyed the carnage, the short-lived dopamine rush that came from embracing their lowest instincts. And they want more. <br><br>For all her faults, <span class='she'>SHE</span> is the only thing that stands between the barbaric bigotry of the right-wing and the dogmatic lunacy of the left-wing. With <span class='she'>HER</span>extremely weak mandate, <span class='she'>SHE</span> is up to the Sisyphean task of protecting a country that already rejected <span class='she'>HER</span> in their hearts.<br><br>What would <span class='she'>HER</span> legacy be if they were allowed to succeed? A mere stopping stone for someone worse? A cautionary tale for someone better?<br><br>No, that won't happen. That's not what SHE would have wanted<br><br>With <span class='glitter-text'>MADAM PRESIDENT</span> at the helm…their victory is all but guaranteed.",
            "image_url": "https://file.garden/aPBWYPjiFyWz_Xv2/Madam%20President%20Intro.gif",
            "winning_electoral_vote_number": 270,
            "advisor_url": "https://i.ibb.co/bFGvQ8j/ffffg.png",
            "recommended_reading": ``,
            "has_visits": 0,
            "no_electoral_majority_image": "../static/images/2012-no-majority.jpg"
        }
    }
]

campaignTrail_temp.temp_election_list = [
    {
        "id": 20,
        "year": 2016,
        "is_premium": 0,
        "display_year": "Madam President"
    }
]



e=campaignTrail_temp

campaignTrail_temp.global_parameter_json = [
    {
        "model": "campaign_trail.global_parameter",
        "pk": 1,
        "fields": {
            "vote_variable": 1.125,
            "max_swing": 0.12,
            "start_point": 0.94,
            "candidate_issue_weight": 10,
            "running_mate_issue_weight": 3,
            "issue_stance_1_max": -0.71,
            "issue_stance_2_max": -0.3,
            "issue_stance_3_max": -0.125,
            "issue_stance_4_max": 0.125,
            "issue_stance_5_max": 0.3,
            "issue_stance_6_max": 0.71,
            "global_variance": 0.01,
            "state_variance": 0.005,
            "question_count": 30,
            "default_map_color_hex": "aliceblue",
            "no_state_map_color_hex": "#999999"
        }
    }
]

e.candidate_json = [
    {
        "model": "campaign_trail.candidate",
        "pk": 131,
        "fields": {
            "first_name": "Hillary",
            "last_name": "Clinton",
            "election": 20,
            "party": "Democratic", 
            "state": "New York",
            "priority": 1,
            "description": "<h2 style='text-decoration: underline solid #8B0000 4px; color: #90D5FF; font-family: Times New Roman; font-style: italic; font-size: 30px; margin: 6px 0 20px 0;'><b>Hillary Clinton</b></h2><div style='font-size: 14px; max-height: 250px; overflow-y: auto;'><b><span style='margin: 6px 0 20px 0;'>More than 45,000 Americans die annually due to a lack of health insurance.</span></b><br><br>When did it start? When did people begin foaming at the mere mention of your name? When did you become a rug for people to scrub their dirty feet on instead of someone with thoughts and feelings?<br><br><i>You're really stupid if you think a girl can be elected president.'<br><br></i>It was probably here, a lost election for high-school president. Teenagers can be pretty cruel, especially males. For the last fifty years, your political career has been hearing some variant of these words, over and over.<br><br>You heard them when your healthcare plan was killed. You heard them when the media nailed you to the wall for a mistake your husband made. You heard them when a charismatic freshman beat you because of a war you didn't start. You heard them when people accused you of killing people you didn't even know. You heard them when a Socialist seatwarmer and a former friend turned Manchurian candidate made your life impossible over things you don't believe in.<br><br>And yet…you are still there, standing in the White House. Ready to work, ready to deliver. At your feet, a nation with millions of those high-school bullies, waiting to sink their teeth into you again. You won't give them the satisfaction. There are many beautiful things in life worth fighting for.<br><br>Besides, they can't keep doing this forever, right?</div>",
            "color_hex": "#698ac0",
            "secondary_color_hex": '#1d36b5',
            "is_active": 1,
            "image_url": "https://file.garden/aPBWYPjiFyWz_Xv2/Hillary%20portait.jpg",
            "electoral_loss_message": "Lose",
            "no_electoral_majority_message": "Tie",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 132,
        "fields": {
            "first_name": "The",
            "last_name": "Deplorables",
            "election": 20,
            "party": "The Republic",
            "state": "New York",
            "priority": 1,
            "description": "Description",
            "color_hex": "#ea7363",
            "secondary_color_hex": '#b51d1d',
            "is_active": 0,
            "image_url": "https://i.imgur.com/LHGLkG9.png",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": null,
            "candidate_score": 1,
            "running_mate": false
        }
    },
    {
        "model": "campaign_trail.candidate",
        "pk": 137,
        "fields": {
            "first_name": "Tim",
            "last_name": "Kaine",
            "election": 20,
            "party": "The Democracy",
            "state": "Virginia",
            "priority": 1,
            "description": "<p></p>",
            "secondary_color_hex": null,
            "is_active": 0,
            "image_url": "https://file.garden/aPBWYPjiFyWz_Xv2/campaign_2016_kaine-jpeg-57fa3.jpg",
            "electoral_victory_message": "This guy wins!",
            "electoral_loss_message": "This guy loses!",
            "no_electoral_majority_message": "We all win?",
            "description_as_running_mate": "<h2 style='text-decoration: underline solid #8B0000 4px; color: #90D5FF; font-family: Times New Roman; font-style: italic; font-size: 30px; margin: 6px 0 20px 0;'>Tim Kaine</h2><div style='max-height: 250px; font-size: 14px; overflow-y:auto'><b><span style='margin: 6px 0 20px 0;'>More than 19,000,000 American women lack access to reproductive healthcare.</span></b><br><br>Few words could describe Timothy Michael Kaine better than boring. He is unremarkable, a nobody, someone people forget is the vice-president. He is no Lyndon, nor Cheney. He is just Tim, yet he is also so much more.<br><br>Tim is the vice-president, the second-in-line to the throne if Hillary is to fall, yet he doesn't seem to think about that possibility. He is always bogged down in the Senate, making deals, alliances, finding a way to push the legislation forward, to compromise, never to be radical, never to be a Sanders. He might appear at some presidential balls, but he knows where he belongs.<br><br>He is a wild card, without being wild, able to transform his ideology into anything Clinton needs at that moment. He can be a progressive, a dove, a hawk, and a blue dog; he can be anything, he just needs a little push from the Oval to make it happen. Although some nights, when he is alone in the Naval Observatory, he looks upon the sky, wondering if this really is his destiny.<br><br></div>",
            "candidate_score": 1,
            "running_mate": true
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 138,
      "fields": {
          "first_name": "Republican",
          "last_name": "Committee",
          "election": 20,
          "party": "The Republic", 
          "state": "Virginia",
          "priority": 1,
          "description": "Windows.",
          "color_hex": "#c40000",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": "https://i.imgur.com/SOnaMyB.png",
          "electoral_victory_message": "This guy wins!",
          "electoral_loss_message": "This guy loses!",
          "no_electoral_majority_message": "We all win?",
          "description_as_running_mate": "description",
          "candidate_score": 1,
          "running_mate": true
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 133,
      "fields": {
          "first_name": "Left",
          "last_name": "Left",
          "election": 20,
          "party": ".",
          "state": ".",
          "priority": 1,
          "description": ".",
          "color_hex": "#8f0606",
          "secondary_color_hex": 'rgb(19, 117, 18)',
          "is_active": 0,
          "image_url": "https://i.imgur.com/LHGLkG9.png",
          "electoral_victory_message": ".",
          "electoral_loss_message": ".",
          "no_electoral_majority_message": ".",
          "description_as_running_mate": null,
          "candidate_score": 0,
          "running_mate": false
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 134,
      "fields": {
          "first_name": "Right/Schizo",
          "last_name": "Right/Schizo",
          "election": 20,
          "party": ".",
          "state": ".",
          "priority": 1,
          "description": ".",
          "color_hex": "rgb(213, 178, 21)",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": ".",
          "electoral_victory_message": ".",
          "electoral_loss_message": ".",
          "no_electoral_majority_message": ".",
          "description_as_running_mate": ".",
          "candidate_score": 0,
          "running_mate": false
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 139,
      "fields": {
          "first_name": "Opposition",
          "last_name": "Opposition",
          "election": 20,
          "party": ".",
          "state": ".",
          "priority": 1,
          "description": ".",
          "color_hex": "rgb(213, 178, 21)",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": ".",
          "electoral_victory_message": ".",
          "electoral_loss_message": ".",
          "no_electoral_majority_message": ".",
          "description_as_running_mate": ".",
          "candidate_score": 0,
          "running_mate": true
        }
    },
    {
      "model": "campaign_trail.candidate",
      "pk": 140,
      "fields": {
          "first_name": "Opposition",
          "last_name": "Opposition",
          "election": 20,
          "party": ".",
          "state": ".",
          "priority": 1,
          "description": ".",
          "color_hex": "rgb(213, 178, 21)",
          "secondary_color_hex": null,
          "is_active": 0,
          "image_url": ".",
          "electoral_victory_message": ".",
          "electoral_loss_message": ".",
          "no_electoral_majority_message": ".",
          "description_as_running_mate": ".",
          "candidate_score": 0,
          "running_mate": true
        }
    }
]


campaignTrail_temp.running_mate_json = [
    {
        "model": "campaign_trail.running_mate",
        "pk": 1,
        "fields": {
            "candidate": 131,
            "running_mate": 137
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 2,
        "fields": {
            "candidate": 132,
            "running_mate": 138
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 3,
        "fields": {
            "candidate": 133,
            "running_mate": 139
        }
    },
    {
        "model": "campaign_trail.running_mate",
        "pk": 2,
        "fields": {
            "candidate": 134,
            "running_mate": 140
        }
    }
]

campaignTrail_temp.opponents_default_json = [
    {
        "election": 20,
        "candidates": [
            131,
            132,
            133,
            134
        ]
    }
]

campaignTrail_temp.opponents_weighted_json = [
    {
        "election": 20,
        "candidates": [
            131,
            132,
            133,
            134
        ]
    }
]

$("#music_player").children().slice(0, 2).hide();
$("#modLoadReveal, #modloaddiv").hide();
function hiderr() {
    $(".game_header").hide(); // This line hides the game header

    // Request the next frame
    requestAnimationFrame(hiderr);
}

// Start the constant hiding process
requestAnimationFrame(hiderr);

function updateGameHeaderContentAndStyling() {
    // Intentionally left blank to disable the function
}
updateGameHeaderContentAndStyling();
// Function to create and prepend the new header
function reallyUpdate() {
    // Remove the existing header if it exists
    $("#game_header22").remove();

    const newHeader = $("<div>", {
        id: "game_header22",
        style: "background-color: #2354b5;",
        html: `<img src="https://i.imgur.com/QD8xsKr.png" alt="MADAM PRESIDENT" style="width: 960px;background-color: #2354b5; line-height: normal;">`
    });

    $("#game_window").prepend(newHeader); // Add the new header at the top of the game_window
}

// Set up the event listener for button clicks
$(document).on("click", "button", function() {
    reallyUpdate(); // Call the update function each time a button is clicked
});

document.querySelectorAll('h4').forEach(h4 => h4.style.textIndent = '-9999px');
nct_stuff.themes[nct_stuff.selectedTheme].coloring_window = "rgb(23, 52, 94)";

$("#game_window")[0].style.backgroundColor = nct_stuff.themes[nct_stuff.selectedTheme].coloring_window;
$(".container")[0].style.backgroundColor = "#960000";
$("#inner_window_1 h3").css("text-align", "center").text("Are you ready to bridge the path forward for America?");

document.getElementById("inner_window_1").children[0].innerHTML= `<div style="color: white; font-family: 'SharpUnityBold'; text-align: center; font-size: 24px;">Dear Hillary:</div>`
document.getElementById("inner_window_1").style = "background-color: white; color: black; text-align: center; ';"
document.getElementById("inner_window_1").children[1].style.marginLeft = "-30px";
document.getElementById("inner_window_1").children[1].innerHTML = `<div style="color: red; font-family: 'SharpUnityBold'; font-size: 24px;"><img src="https://file.garden/aOp8cCiQ5ho9r5b1/DjMzLo2.mp4" width="250" height="auto" alt="for dorothy"><p>It's been a while.<p>How are you doing?Are you eating right? Are you sleeping well? How is Betsy doing?</p><p>You look sad, honey. What's wrong? You always wanted to be there. You were so excited about it last time.<p> Is someone giving you trouble? Is Bill back to his old habits? Are those two cranks again?</p><p><span class="them">Them? They</span>keep going after you, even after you beat <span class="them">them?</span><p>Don't give up, sweetheart. You worked so hard for this; you earned it. You are Hillary Rodham Clinton, President of the United States.<span class="them">They</span> are nothing compared to you. You can't let them win.</p></div>`;
document.getElementById('game_start').innerHTML = 'KEEP GOING';
document.getElementById("header").src = "https://i.imgur.com/ume3PQ0.jpeg";
document.querySelector('.campaign_trail_start_emphasis').style.backgroundColor = 'white';
document.body.background = "https://i.imgur.com/IPdSFlu.png";
document.head.innerHTML += "<style>#results_container {color:#000000;} .inner_window_w_desc {background-color: #17345e !important;}</style>";        

window.ondragstart = function() { return false; } 

const startScreenUpdater = setInterval(function() {

        const candSummary = document.getElementById("candidate_summary");
        const runSummary = document.getElementById("running_mate_summary")
        const prologue = document.getElementById("inner_window_1");
        const electionHeader = document.querySelector('form[name="election_year"] h3');
        const candHeader = document.querySelector('form[name="candidate"] h3');
        const runHeader = document.querySelector('form[name="running mate"] h3')

        if (prologue && !prologue.dataset.modified) {
            prologue.children[0].innerHTML = `<div style="color: black; font-family: 'SharpUnityBold'; text-align: center; font-size: 24px;">Dear Hillary:</div>`;
            prologue.style = "background-color: white; color: black; text-align: center; height: auto";
            prologue.children[1].innerHTML = `<img src="https://file.garden/aOp8cCiQ5ho9r5b1/DjMzLo2.mp4" style="width: 280px; height: auto; border: 3px solid black; margin-top: 10px; margin-bottom: 20px;" alt="for dorothy"><p style="color: black; font-family: 'SharpUnityBold'; font-size: 14px;">It's been a while.<br><br>How are you doing? Are you eating right? Are you sleeping well? How is Betsy doing?<br><br>You look sad, honey. What's wrong? You always wanted to be there. You were so excited about it last time.<br><br>Is someone giving you trouble? Is Bill back to his old habits? Are those two cranks again?<br><br><span class="them">Them? They</span> keep going after you, even after you beat <span class="them">them?</span><br><br>Don't give up, sweetheart. You earned this. Don't let  <span class="them">  them</span>take it way from you.<br><br>Destroy <span class="them">them.</span> Fulfill your destiny.</p>`;
            prologue.dataset.modified = "true";    
        }
        
        if (candSummary && !candSummary.dataset.modified) {
            candSummary.style = "background-color: white; color: black;"
	          candSummary.innerHTML = `
            <p style='text-decoration: underline solid #8B0000 4px; color: #2354b5; font-family: Times New Roman; font-style:italic; font-size: 30px; margin: 6px 0 20px 0;'><b>Hillary Clinton - New York</b></p>
            <div style='max-height: 250px; font-size: 14px; overflow-y: auto;'><b><span style='margin: 6px 0 20px 0; font-size:16px;'>More than 45,000 Americans die annually due to a lack of health insurance.</span></b>
                    <br><br>When did it start? When did people begin foaming at the mere mention of your name? When did you become a rug for people to scrub their dirty feet on instead of someone with thoughts and feelings?<br><br><span class="them" style="margin-left: 10px;">"You're really stupid if you think a girl can be elected president."<br><br></span><br><br>It was probably here, a lost election for high-school president. Teenagers can be pretty cruel, especially males. For the last fifty years, your political career has been hearing some variant of these words, over and over.<br><br>You heard them when your healthcare plan was killed. You heard them when the media nailed you to the wall for a mistake your husband made. You heard them when a charismatic freshman beat you because of a war you didn't start. You heard them when people accused you of killing people you didn't even know. You heard them when a Socialist seatwarmer and a former friend turned Manchurian candidate made your life impossible over things you don't believe in.<br><br>And yet…you are still there, standing in the White House. Ready to work, ready to deliver. At your feet, a nation with millions of those high-school bullies, waiting to sink their teeth into you again. You won't give them the satisfaction. There are many beautiful things in life worth fighting for.<br><br>Besides, they can't keep doing this forever, right?</div>`
            candSummary.dataset.modified = "true";       
	      }

        if (runSummary && !runSummary.dataset.modified) {
            runSummary.style = "background-color: white; color: black;"
	          runSummary.innerHTML = `
            <p style='text-decoration: underline solid #8B0000 4px; color: #2354b5; font-family: Times New Roman; font-style: italic; font-size: 30px; margin: 6px 0 20px 0;'><b>Tim Kaine - Virginia </b></p>
            <div style='max-height: 250px; font-size: 14px; overflow-y: auto;'><b><span style='margin: 6px 0 20px 0; font-size:16px;'>More than 19,000,000 American women lack access to reproductive healthcare.</span></b>
                    <br><br>Few words could describe Tim Kaine better than boring. He is unremarkable, a nobody, someone people forget is the vice-president. He is no Lyndon, nor Cheney. He is just Tim, yet he is also so much more.<br><br>Tim is the vice-president, the second-in-line to the throne if Hillary is to fall, yet he doesn't seem to think about that possibility. He is always bogged down in the Senate, making deals, alliances, finding a way to push the legislation forward, to compromise, never to be radical, never to be a Sanders. He might appear at some presidential balls, but he knows where he belongs.<br><br>He is a wild card, without being wild, able to transform his ideology into anything Clinton needs at that moment. He can be a progressive, a dove, a hawk, and a blue dog; he can be anything, he just needs a little push from the Oval to make it happen. Although some nights, when he is alone in the Naval Observatory, he looks upon the sky, wondering if this really is his destiny.<br><br></div>`
            runSummary.dataset.modified = "true";
	      }

        if (electionHeader && !electionHeader.dataset.modified) {
          electionHeader.innerHTML = `<div style="color: white; font-family: 'SharpUnityBold';">Prove them wrong:</div>`;
          electionHeader.dataset.modified = "true";
        }

        if (candHeader && !candHeader.dataset.modified) {
          candHeader.innerHTML = `<div style="color: white; font-family: 'SharpUnityBold';">Select your daughter:</div>`;
          candHeader.dataset.modified = "true";
        }

        if (runHeader && !runHeader.dataset.modified) {
          runHeader.innerHTML = `<div style="color: white; font-family: 'SharpUnityBold';">Select your load:</div>`;
          runHeader.dataset.modified = "true";
        }

        if (prologue?.dataset.modified && candSummary?.dataset.modified && runSummary?.dataset.modified && relectionHeader?.dataset.modified && candHeader?.dataset.modified && runHeader?.dataset.modified) {
          clearInterval(startScreenUpdater);
        }  
}, 1)

// Creates Hover effect

const hoverEffect = setInterval(function() {
    const portraitImages = document.querySelectorAll(".person_image img");

    portraitImages.forEach(img => {
        
        if (img.dataset.hoverActive) return;

        const currentSrc = img.src;
        let hoverSrc = "";

        if (currentSrc.includes("Hillary%20portait.jpg")) {
            hoverSrc = "https://file.garden/aPBWYPjiFyWz_Xv2/Clinton%202.png";
        } else if (currentSrc.includes("https://file.garden/aPBWYPjiFyWz_Xv2/campaign_2016_kaine-jpeg-57fa3.jpg")) { 
            hoverSrc = "https://file.garden/aPBWYPjiFyWz_Xv2/kaine%202.webp";
        }

        
        if (hoverSrc) {
            img.style.transition = "opacity 0.4s ease-in-out";
            
            img.addEventListener("mouseenter", function() {
                this.style.opacity = "0";
                setTimeout(() => {
                    this.src = hoverSrc;
                    this.style.opacity = "1";
                }, 200);
            });

            img.addEventListener("mouseleave", function() {
                this.style.opacity = "0";
                setTimeout(() => {
                    this.src = currentSrc;
                    this.style.opacity = "1";
                }, 200);
            });

            img.dataset.hoverActive = "true";
        }
    });
}, 1);


// Set ups observer

let observerRunning = false;
var masterObserver = new MutationObserver(handleMutations);

function handleMutations(mutationsList, observer) {
    if (observerRunning) return;
    observerRunning = true;
    startScreenUpdater();
    hoverEffect();
    observer.observe(document.documentElement, { childList: true, subtree: true });
    observerRunning = false;
}

masterObserver.observe(document.documentElement, { 
    childList: true, 
    subtree: true 
});


window.ondragstart = function() { return false; } 

const morgan = document.createElement('style');


// Add the CSS rule to the style element
morgan.textContent = `

.them {
    display: inline-block;
    font-weight: bold;
    color: #FFFFFF; /* Keeps the text legible against the dark smoke */
    filter: blur(0.2px); /* Slight blur on the text itself for a softer look */
    animation: dark-smoke 5s ease-in-out infinite;
}

@keyframes dark-smoke {
  0%, 100% {
    text-shadow: 
        0 0 5px #000000,
        0 0 10px #000000,
        0 0 15px #000000, 
        0 0 30px #000000, 
        0 0 50px rgba(0, 0, 0, 1);    
    transform: scale(1);
  }
}

@keyframes dark-smoke {
  50% {
    text-shadow: 
        0 0 5px #000000,
        0 0 10px #000000,
        0 0 15px #000000, 
        0 0 30px #000000, 
        0 0 50px rgba(0, 0, 0, 1);   
    transform: scale(1);
  }
}

/* Killary */

.she {
  color: #f9d7dd;
}

/* Custom Intro Glitter Thing */

  @import url('https://fonts.googleapis.com/css?family=Emblema One');

  @font-face {
  font-family: 'Sharp Sans';
  src: url('path/to/your/sharpsans-webfont.woff2') format('woff2'),
       url('path/to/your/sharpsans-webfont.woff') format('woff');
  font-weight: normal;
  font-style: normal;
  }

 .glitter-text {
	font-family: 'Sharp Sans', Helvetica, Arial, sans-serif;
  font-weight: bold;
	-webkit-background-clip: text;
  	-webkit-text-fill-color: transparent;	
	background-image: url(https://i.pinimg.com/originals/69/e5/27/69e527204a72e13a87357ce653a4c5e3.gif);
	background-size: 400px;
	background-attachment: unset;
	background-position: 0%;
	animation: glitter-moving 10s linear infinite;
	animation-fill-mode: forwards;
	animation-play-state: running;
	animation-timing-function: linear;
  }

  @keyframes glitter-moving {
	0% {
		background-position: 0%;	
	  }
	50% {
		background-position: 100%;	
	  }
	100% {
		background-position: 0%;
	  }
  }

  

  input[type="radio"] {
    appearance: none;
    border-radius: 50%;
    width: 12px;
    height: 12px;
    border: 4px solid rgb(255, 255, 255);
    transition: 0.5s all cubic-bezier(0.4, 0, 1, 1);
    margin-right: 7px;
    margin-left: 7px;
  }
  input[type="radio"]:checked {
    border: 5px solid rgb(150, 0, 0);
  }

  .person_summary ul {
    display: none !important;
  }
  
  .person_description_window {
    color: aliceblue;
    background-color: #012257;
    overflow-y: hidden !important;
  }

  .person_image {
    height:256px;
  }

  #candidate_form h3 {
    color: #d8dde6;
  }
  #election_year_form h3 {
    color: #d8dde6;
  }
  #running_mate_form h3 {
    color: #d8dde6;
  }
  #game_options h3 {
    color: #d8dde6;
  }
  #difficulty_level h3 {
    color: #d8dde6;
  }

  .overlay_window p {
    margin-top: 10px;
  }
    #running_mate_description_window { color: aliceblue; background-color: #012257 }
    #election_description_window { background-color: black; width: auto; height:324px;}
    #opponent_selection_description_window { color: aliceblue; background-color: #012257 }
    #election_summary {  
          color: white; font-size: 14px; text-align: right; z-index: 0; width:auto; height:324px;}
    #election_summary p {
          font-size: 13px;
          width: 645px;
          margin-left: -400px;
          height: 324px;
        }
    #election_image {
          margin-left: 0px;
          margin-top: 0px;
          width:390px;
          height: 318px;
          background-image: 
            linear-gradient(to right, transparent 85%, rgba(0, 0, 0, 1)), 
            url('https://file.garden/aPBWYPjiFyWz_Xv2/Madam%20President%20Intro.gif'); 
          background-size: cover; 
          z-index: 1;
        }
    #election_image img{
          padding: 1px 1px; 
          border: 1px solid #C9C9C9;
          z-index: 0;
          opacity: 0;
        }
    #election_summary p {
          color: white;
          font-size: 14px;
          width: 645px;
          margin-left: -400px;
        }
    #election_id_button {background: #D6342F; position: relative;}
    #credits { position: relative; }
    #site_credits {color: white; }
    .inner_window_question h3 {margin: 6px 1em .5em;border: double;border-color: aliceblue;background-color: #FFFFFF}
    .inner_window_question {margin: 6px 1em .5em;border: double;border-color: aliceblue;background-color: #FFFFFF; height: 300px}
    #progress_bar { color: aliceblue; background-color: #111d2b }
    #map_footer i { color:aliceblue;}
    #final_results_description {color:aliceblue; overflow-y:scroll; height: 300px;}
    p {font-size: 97%; font-family:helvetica; margin:0px; margin-bottom: 30px; color:aliceblue;background-color: transparent !important;}
    #trackSel label { color: aliceblue ;background-color: #223b61;}
    #trackSel { background-color: #223b61;}
    #menu_container { background-color: #223b61;}
    .inner_window_sign_display { background-color: #111d2b; border-radius: 8px;}
    #game_window { height: 650px;}
    #open_custom_theme, #achButton, #mobileModeButton, #cheat_menu_button, #customThemesButton, [onclick^="activateBenefitCheck()"], [onclick^="activateCheatMenu()"] {background-color: white; color: #2354b5}
    

#game_window {
    height: 60em;
}

    #below_header { height: auto; }
    #campaign_sign { width: 240px ;background-position: center;margin-top: -20px; text-indent: -9999px; color: #0077c5; background-repeat: no-repeat; background-image: url("https://i.imgur.com/KYCFiWe.png"); background-size: 240px; height: 100px; color: aliceblue; border-color: #1c244a; }
    .visit_text {font-weight: 700; font-size: 1.1em; text-indent: -9999999px;}
    #relations_view div:nth-of-type(1) button, #confirm_visit_button, #no_visit_button, #final_results_description, #ok_button, #no_feedback_button, #sort_tab, #state_tab, #ExportFileButton, #feedback_window, #feedback_window h3, #nextyButton, #backyButton, #visit_content h3, #final_result_button, #overlay_result_button, #state_result, #state_result h3, #state_result p, #trackSel label, #trackSel, #selectSoundtrack, #map_container, #menu_container, #new_game_window h3, #new_game_window, #new_game_button, #cancel_button, #goBackButton, #administration_button, #overall_result, #overall_result_container, #overall_result h3, #state_info, #state_info h3, #state_info p, #state_info ul, #pvswitcher, #ev_est, #resume_questions_button, #margin_switcher, #AdvisorButton, #game_start, #election_id_button, #candidate_id_button, #candidate_id_back, #running_mate_id_back, #running_mate_id_button, #opponent_selection_id_button, #opponent_selection_id_back, #answer_select_button, #view_electoral_map, #visit_window, #election_night_window, #election_night_window h3, .final_menu_button {color: white; background-color: #D6342F;}
    #game_header22 h2 {font-family: 'SharpUnity'; background-color: '#FFFFFF'; line-height: normal; font-style: normal}
    img {border-radius: 10px;}
    #map_container {background-color: #182b4d;
    }

    .candidate-image {
    transition: all 0.3s ease;
    cursor: pointer;
    filter: grayscale(20%);
  }

  .candidate-image:hover {
    filter: grayscale(0%) brightness(1.1);
    transform: scale(1.05);
    box-shadow: 0 0 15px rgba(144, 213, 255, 0.6);
  }


  @font-face {
    font-family: "SharpUnityBold";
    src: url("https://file.garden/Z0FdkcTkDnGVVCGf/SharpUnity-Extrabold%20(4).ttf") format("truetype"),
         local("Times New Roman");
}

  p.customfont { 
    font-family: "SharpUnityBold";
  }

  span.customfont { 
    font-family: "SharpUnityBold";
  }

* {
    box-sizing: border-box;
  }

  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #2e2e2e;
    background-color: #f5f5f5;
    margin: 0;
    padding: 0;
    -webkit-font-smoothing: antialiased;
  }

  /* Banner graphic from Obama’s second term */
  header {
    background: url('https://i.imgur.com/your-second-term-banner.jpg') center/cover no-repeat;
    height: 240px;
    position: relative;
  }

  .tooltip {
          position: absolute; 
          visibility: hidden; 
          opacity: 0;
          transition: opacity 0.3s ease, visibility 0s 0.3s; 
          background-color: #333;
          color: #fff;
          padding: 8px;
          border-radius: 6px;
          max-width: 200px; 
          text-align: center; 
          left: 61%; 
          top: 4%; 
          transform: translate(-50px, 0px); 
  }

  .tooltip-container:hover .tooltip {
      pointer-events: auto; 
      transition-delay: 0s; 
      background-color: #201F1A;
      background-Image: url("https://files.catbox.moe/4ei9g3.png");
      background-size: cover; 
      font-family: Arial, sans-serif !important;
      font-style: normal !important;
      box-shadow: 0px 4px 8px rgba(0, 0, 0, 0.1);
      text-align: left; 
      line-height: 1.2; 
  }

  .tooltip img {
      display: block; 
      margin: 0 auto -13px;
      max-width: 50%; 
      // border: 1px solid #C9C9C9;
  }


  .inner_window_question h3 {
            background-color: #ffe8f0;
        }

   .tooltip-container {
   opacity: 1;
   transition-delay: 0.5s;
   border-bottom: 1px dotted blue; 
  }

.inner_window_question {
	height: 65%;
}
#main_content_area {
	height: 57%;
}
.inner_window_question h3 .mytooltip{
            color: #006bad;
        }
  
        .mytooltip {
           font-family: Times New Roman;
            position: relative;
            display: inline-block;
            cursor: pointer;
            color: #006bad;
            font-style: italic;
            text-decoration: underline solid #8B0000 4px;
        }
  
        .mytooltip .mytooltiptext {
            width: 240px;
            background-color: #3b78a8;
            color: black;
            text-align: center;
            border-radius: 6px;
            padding: 10px;
            position: absolute;
            z-index: 99;
            bottom: 20%;
            left: 20%;
            margin-left: -90px;
            opacity: 0;
            transition: opacity 0.3s;
            border: 1px solid black;
            pointer-events: none;
            font-size: 13px !important;
            line-height: 1.5em !important;
            font-style: normal !important;
            font-weight: bold;
    color: #FFFFFF; /* Keeps the text legible against the dark smoke */
    filter: blur(0.2px); /* Slight blur on the text itself for a softer look */
    animation: dark-smoke 5s ease-in-out infinite;
        }
  
        .mytooltip .mytooltiptext img {
            max-width: auto;
            height: auto;
            box-shadow: 0 0 15px rgba(144, 213, 255, 0.6);
        }
  
        .mytooltip:hover .mytooltiptext {
            opacity: 1;
            transition-delay: 0.5s;
        }
 


  header h1 {
    position: absolute;
    bottom: 20px;
    left: 30px;
    color: white;
    font-family: Georgia, serif;
    font-size: 32px;
    text-shadow: 0 2px 6px rgba(0,0,0,0.4);
  }

  /* Faux Tabs */
  .tabs {
    display: flex;
    margin: 20px auto;
    max-width: 1000px;
  }
  .tab {
    flex: 1;
    padding: 12px 20px;
    text-align: center;
    background: #e1ecf4;
    color: #205493;
    font-weight: 600;
    cursor: pointer;
    border-top-left-radius: 8px;
    border-top-right-radius: 8px;
    margin-right: 4px;
    transition: background 0.2s;
  }
  .tab:last-child { margin-right: 0; }
  .tab.active, .tab:hover {
    background: #66b3ff;
    color: white;
  }

  .main-container {
    padding: 20px;
    max-width: 1000px;
    margin: 0 auto 40px;
  }

  /* Ribbon label */
  .ribbon {
    position: relative;
    background: #3399ff;
    color: white;
    padding: 6px 12px;
    display: inline-block;
    margin-bottom: 16px;
    font-size: 14px;
    font-weight: 500;
  }
  .ribbon:after {
    content: '';
    position: absolute;
    right: -10px;
    top: 0;
    border-width: 8px 0 8px 10px;
    border-style: solid;
    border-color: transparent transparent transparent #3399ff;
  }

  h3 { color: #205493; margin-bottom: 0.5em; }
  p { margin-bottom: 20px; }

  /* Radio inputs */
  input[type="radio"] {
    appearance: none;
    border-radius: 50%;
    width: 14px; height: 14px;
    border: 2px solid #3399ff;
    margin: 0 8px;
    transition: border-color 0.2s;
  }
  input[type="radio"]:checked {
    background-color: #3399ff;
  }

  /* Buttons */
  button,
  #confirm_visit_button, #no_visit_button, #ok_button, #feedback_window h3,
  #nextyButton, #backyButton, #final_result_button, #overlay_result_button,
  #new_game_button, #cancel_button, #goBackButton,
  #administration_button, #game_start, #answer_select_button,
  .final_menu_button {
    background: #D6342F;
    border: 1px solid #3b78a8;
    color: white;
    text-transform: uppercase;
    font-family: SharpUnityBold;
    font-weight: bold;
    font-size: 13px;
    padding: 6px 14px;
    cursor: pointer;
    transition: background 0.2s, transform 0.1s;
  }

  button:hover {
    background: linear-gradient(to bottom, #e34a45 0%, #b51d1d 100%) !important;
    border: 1px solid #960000;
  }

  #open_custom_theme:hover, #achButton:hover, #mobileModeButton:hover, #cheat_menu_button:hover, #customThemesButton:hover, [onclick^="activateBenefitCheck()"]:hover, [onclick^="activateCheatMenu()"]: hover {
    background: linear-gradient(to bottom, #ffffff 0%, #f2f2f2 100%) !important;
    border: 1px solid #960000;
  }


  button:active {
    background: #2e6a94;
    transform: translateY(1px);
  }

  /* Rounded content cards with hover glow */
  .card {
    background: #fff;
    border-radius: 18px;
    padding: 20px;
    box-shadow: 0 6px 16px rgba(0,0,0,0.1);
    margin-bottom: 20px;
    transition: box-shadow 0.3s;
  }
  .card:hover {
    box-shadow: 0 12px 28px rgba(0,0,0,0.15);
  }

  /* Game window */
  #game_window {
    background: #fff;
    border-radius: 20px;
    box-shadow: 0 8px 24px rgba(0,0,0,0.15);
    height: auto;
    padding: 16px;
    margin-bottom: 40px;
  }
  

  img {
    max-width: 100%;
    border-radius: 6px;
    transition: transform 0.3s;
  }
  

  #map_container {
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    padding: 16px;
  }

  @font-face {
    font-family: "SharpUnityBold";
    src: url("https://file.garden/Z0FdkcTkDnGVVCGf/SharpUnity-Extrabold%20(4).ttf") format("truetype");
  }

  /* Responsive tabs switch stacking */
  @media (max-width: 600px) {
    .tabs { flex-direction: column; }
    .tab { margin-bottom: 4px; }
  }

  /* Simple fade-in animation */
  .fade-in {
    opacity: 0;
    animation: fadeIn 0.6s forwards ease-out;
  }
  @keyframes fadeIn {
    to { opacity: 1; }
  }
    `;

document.head.appendChild(morgan);

tooltipList = [
      // Q1
      {searchString: "Bernie", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Bernie%20Sanders%20tooltip> One heart palpitation away from making the world a favor."},
      {searchString: "Bernie Sanders", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Bernie%20Sanders%20tooltip> One heart palpitation away from making the world a favor."},
      {searchString: "Senator Sanders", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Bernie%20Sanders%20tooltip> One heart palpitation away from making the world a favor."},
      {searchString: "Sanders", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Bernie%20Sanders%20tooltip> One heart palpitation away from making the world a favor."},
      {searchString: "Donald Trump", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Donald%20Trump%20tooltip><br> Happier times, before his deal with the Devil. Destroying him would be an act of mercy."},
      {searchString: "Donald J. Trump", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Donald%20Trump%20tooltip><br> Happier times, before his deal with the Devil. Destroying him would be an act of mercy."},
      {searchString: "Trump", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Donald%20Trump%20tooltip><br> Happier times, before his deal with the Devil. Destroying him would be an act of mercy."},
      {searchString: "Dorothy", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Dorothy%20tooltip><br> She gave you the tools to reach the sky. How selfish of you would be to break them?"},
      {searchString: "Deborah", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Deborah%20Hershan%20tooltip><br> Deborah Hershan, Secretary of Transportation. Makes infrastructure week fun."},
      {searchString: "Sheryl", explanationText: "<img src=https://file.garden/aOp8cCiQ5ho9r5b1/Sheryl%20Sandberg%20tooltip><br> Sheryl Sandberg, Secretary of Treasury. Smart gal who knows the computers."},

]

campaignTrail_temp.modBoxTheme = {
    "header_color": "#020073",
    "header_text_color": "aliceblue",
    "description_text_color": "aliceblue",
    "description_background_color": "#610b0b",
    "main_color": "#4e3a52",
    "secondary_color": "#02003a",
   "ui_text_color": "aliceblue"
  }

}

$("#music_player").children().slice(0, 2).hide();
$("#modLoadReveal, #modloaddiv").hide();
function hiderr() {
    $(".game_header").hide(); // This line hides the game header

    // Request the next frame
    requestAnimationFrame(hiderr);
}

// Start the constant hiding process
requestAnimationFrame(hiderr);

function updateGameHeaderContentAndStyling() {
    // Intentionally left blank to disable the function
}
updateGameHeaderContentAndStyling();
// Function to create and prepend the new header
function reallyUpdate() {
    // Remove the existing header if it exists
    $("#game_header22").remove();

    const newHeader = $("<div>", {
        id: "game_header22",
        style: "background-color: #2354b5;",
        html: `<img src="https://i.imgur.com/QD8xsKr.png" alt="MADAM PRESIDENT" style="width: 960px;background-color: #2354b5; line-height: normal;">`
    });

    $("#game_window").prepend(newHeader); // Add the new header at the top of the game_window
}

// Set up the event listener for button clicks
$(document).on("click", "button", function() {
    reallyUpdate(); // Call the update function each time a button is clicked
});

var songs = [
    {
        title: 'Deviltown',
        artist: 'Cavetown',
        audioSrc: 'https://files.catbox.moe/461m6a.mp3', // Banger, depressed vibe? demoted when mod priority chnaged; REPROMOTED when it beat fucking AMOUR PLASTIQUE in the general election
        albumArt: 'https://files.catbox.moe/254eo0.png'   //
    },
    {
        title: 'Lost Umbrella',
        artist: '稲葉曇',
        audioSrc: 'https://audio.jukehost.co.uk/oZZf116GTWg0vCDL7qmGWoZggiJbEFeB',  // This is such a bop, it earns its place here by right of god and the french empire
        albumArt: 'https://files.catbox.moe/dlk0gm.jpg'    // videoclub? why would they name themselves that? like, what does thaat mean? they LITERALLY make music, and call it VIDEOclub, do they also make video? i dont know, and its more interesting that way
    },
    {
        title: 'bad guy',
        artist: 'Billie Eilish',
        audioSrc: 'https://audio.jukehost.co.uk/KlE7FXOUcihxETEZjCpfVlvIAdjkYxX0', // Banger
        albumArt: 'https://files.catbox.moe/6lko2k.jpg'   //
    },
    {
        title: 'Mrs Magic',
        artist: 'Strawberry Guy',
        audioSrc: 'https://files.catbox.moe/94gaaa.mp3',  // Tannenberg INSISTED on this one, and its decent
        albumArt: 'https://i.imgur.com/d0kDKlA.png'    // THAT GIRL IS LITERALLY ME
    },
    {
        title: 'Washing Machine Heart',
        artist: 'Mitski',
        audioSrc: 'https://audio.jukehost.co.uk/euRyDleY2vjbYCCmSYOZd7eKi1uSl6LK',  // Tannenberg INSISTED on this one, and its decent
        albumArt: 'https://files.catbox.moe/eoxhgj.jpg'    // THAT GIRL IS LITERALLY ME
    },
    {
        title: 'm.A.A.d city',
        artist: 'Kendrick Lamar',
        audioSrc: 'https://audio.jukehost.co.uk/EdAE5Uz2hkRVhYTYOArYSm1XhU0cTpQy', // kenny// mad city, works well
        albumArt: 'https://files.catbox.moe/mf6ajc.jpeg'   // kenny
    }//,
    //{
    //    title: 'Amour plastique',
    //    artist: 'Videoclub',
    //    audioSrc: 'https://files.catbox.moe/w87vxn.mp3',  // This is such a bop, it earns its place here by right of god and the french empire
    //    albumArt: 'https://i.imgur.com/mr89PaW.jpeg'    // videoclub? why would they name themselves that? like, what does thaat mean? they LITERALLY make music, and call it VIDEOclub, do they also make video? i dont know, and its more interesting that way
    //},
    //{
    //   title: 'Primmadonna',
    //    artist: 'MARINA',
    //    audioSrc: 'https://files.catbox.moe/fkzmsk.mp3', // marinaaaaa
    //    albumArt: 'https://i.imgur.com/dJ6vKjp.jpeg'   // cooool
    //},
    //{
    //    title: 'Total Entertainment Forever',
    //    artist: 'Father John Misty',
    //    audioSrc: 'https://files.catbox.moe/sroejn.mp3', // genuinely good song, follows "within" very well, both being semi-artpop
    //    albumArt: 'https://files.catbox.moe/pzg88l.jpg'   // decent themeatic connection
    //},
    //{
    //    title: 'Jocelyn Flores',
    //    artist: 'XXXTENTACION',
    //    audioSrc: 'https://files.catbox.moe/kldnky.mp3', // edgy guy but this is short and depressing, works as a good interlude to burn the witch
    //    albumArt: 'https://files.catbox.moe/bscpyr.jpg'   
    //},
    //{
    //    title: 'Burn the Witch',
    //    artist: 'Radiohead',
    //    audioSrc: 'https://files.catbox.moe/yjbg9s.mp3', // ok maybe the title is a reason i picked it
    //    albumArt: 'https://files.catbox.moe/men2b9.jpg'   // 8/10
    //},
    //{
    //    title: 'Intermission',
    //   artist: 'Cavetown',
    //    audioSrc: 'https://files.catbox.moe/zls4vu.mp3', // intermission
    //    albumArt: 'https://files.catbox.moe/qjvb80.jpeg'   
    //},
    //{
    //    title: 'Regret',
    //    artist: 'Everything Everything',
    //    audioSrc: 'https://files.catbox.moe/s8qxxr.mp3', // genuinely good song
    //   albumArt: 'https://files.catbox.moe/0gegmw.jpg'   // a bit too positive IMO but eh itll work
    //},
    //{
    //    title: 'Within',
    //    artist: 'Daft Punk',
    //    audioSrc: 'https://files.catbox.moe/oju8r8.mp3', // cool
    //    albumArt: 'https://files.catbox.moe/1mjz1j.jpg'   // i was told the album was good and this song is the shortest there it sounds nice
    //},
    //{
    //    title: 'American Healthcare',
    //    artist: 'Penelope Scott',
    //    audioSrc: 'https://files.catbox.moe/6h5sca.mp3', // scotty
    //    albumArt: 'https://files.catbox.moe/25dvg1.jpg'   // lolel
    //},
    //{
    //    title: 'Lost Ones',
    //    artist: 'Ms. Lauryn Hill',
    //    audioSrc: 'https://files.catbox.moe/hg7qp5.mp3',  // miseducation is great!
    //    albumArt: 'https://files.catbox.moe/abvz99.jpg'    // fire wood carving
    //},
    //{
    //    title: 'Running Up That Hill (A Deal With God)',
    //    artist: 'Kate Bush',
    //    audioSrc: 'https://files.catbox.moe/mdfsqr.mp3', // the cool
    //   albumArt: 'https://i.imgur.com/SGCusnt.jpeg'   // HOLY SHIT IS THAT A STRANGER THINGS REFERENCE?????
    //},
   // {
     //   title: 'Everybody Wants to Rule the World',
       // artist: 'Pomplamoose/Tears for Fears',
   //     audioSrc: 'https://files.catbox.moe/4bjz79.mp3',  // VERY common song, we found this cover so it still sounds different. Pomplamoose is cool
     //   albumArt: 'https://files.catbox.moe/5nc33l.png'    // She is literally me (again)
    //},
    //{
    //    title: 'This Is the End (For You My Friend)',
    //    artist: 'Anti-Flag',
    //    audioSrc: 'https://files.catbox.moe/3glymi.mp3', // communist band
    //    albumArt: 'https://i.ibb.co/ZM2m90b/Spotify-Mate-com-This-Is-the-End-For-You-My-Friend-Anti-Flag.jpg'   // communism
    //},
    //{
    //    title: '21st Century Suffragette',
    //    artist: 'GIRLBAND!',
    //    audioSrc: 'https://files.catbox.moe/fpsi71.mp3', // hillary is winslow wilson (or whatever woodrow's wife was named) martha?
    //    albumArt: 'https://i.imgur.com/TYaHU7b.jpeg'   // Fire song
    //},
    //{
    //    title: 'Congratulations',
    //    artist: 'MGMT',
    //    audioSrc: 'https://files.catbox.moe/fqlc3j.mp3', // genuinely good song
    //    albumArt: 'https://files.catbox.moe/z1v9jk.jpg'   // a bit too positive IMO but eh itll work
    //}
  ];
  
  let currentSongIndex = 0;
  
  const basert = document.querySelector('.base');
  
  
  const playerContainer = document.createElement('div');
  playerContainer.style.width = '150px';
  playerContainer.style.backgroundColor = '#c82e2e'; // tyhis is the apple mucsic cvolor background background
  playerContainer.style.borderRadius = '15px';
  playerContainer.style.padding = '20px';
  playerContainer.style.color = 'white';
  playerContainer.style.fontFamily = 'Arial, sans-serif';
  playerContainer.style.position = 'relative';
  playerContainer.style.top = '300px'; 
  playerContainer.style.left = '0px';
  playerContainer.style.textAlign = 'center';
  playerContainer.style.borderStyle = 'groove';
  // playerContainer.userSelect = 'none';
  basert.appendChild(playerContainer);
  
  // Create the album art
  const albumArt = document.createElement('img');
  albumArt.style.width = '100%';
  albumArt.style.borderRadius = '15px';
  albumArt.userSelect = 'none';
  playerContainer.appendChild(albumArt);
  
  // Create the song title
  const songTitle = document.createElement('h2');
  songTitle.style.marginTop = '10px';
  songTitle.userSelect = 'none';
  playerContainer.appendChild(songTitle);
  
  // Create the artist name
  const artistName = document.createElement('p');
  artistName.style.fontSize = '14px';
  artistName.style.marginTop = '-10px'; // fuckery
  artistName.style.opacity = '0.8'; // make it look thinner
  artistName.userSelect = 'none';
  playerContainer.appendChild(artistName);
  
  // Create the audio element
  const audio3 = document.createElement('audio');
  audio3.id = 'campaigntrailmusic'; // blalalal
  audio3.loop = false;
  audio3.style.display = 'none'; // destroy rhe other sdtufff
  audio3.userSelect = 'none';
  playerContainer.appendChild(audio3);
  
  // Create the controls container
  const controlsContainer = document.createElement('div');
  controlsContainer.style.display = 'flex';
  controlsContainer.style.justifyContent = 'space-around';
  controlsContainer.style.marginTop = '20px';
  controlsContainer.userSelect = 'none';
  playerContainer.appendChild(controlsContainer);
  
  // Create previous button
  const prevButton = document.createElement('button');
  prevButton.innerHTML = '&#9664;&#9664;'; // arrowss111
  prevButton.style.background = 'none';
  prevButton.style.border = 'none';
  prevButton.style.color = 'white';
  prevButton.style.fontSize = '20px';
  prevButton.style.cursor = 'pointer';
  prevButton.userSelect = 'none';
  controlsContainer.appendChild(prevButton);
  
  // Create play/pause button
  const playButton = document.createElement('button');
  playButton.innerHTML = '&#9658;'; // Playy11
  playButton.style.background = 'none';
  playButton.style.border = 'none';
  playButton.style.color = 'white';
  playButton.style.fontSize = '20px';
  playButton.style.cursor = 'pointer';
  playButton.userSelect = 'none';
  controlsContainer.appendChild(playButton);
  
  // Create next button
  const nextButton = document.createElement('button');
  nextButton.innerHTML = '&#9654;&#9654;'; // arrow 2
  nextButton.style.background = 'none';
  nextButton.style.border = 'none';
  nextButton.style.color = 'white';
  nextButton.style.fontSize = '20px';
  nextButton.style.cursor = 'pointer';
  nextButton.userSelect = 'none';
  controlsContainer.appendChild(nextButton);
  
  // Create the progress bar container
  const progressBarContainer = document.createElement('div');
  progressBarContainer.style.marginTop = '10px';
  progressBarContainer.style.width = '100%';
  progressBarContainer.style.height = '5px';
  progressBarContainer.style.backgroundColor = 'rgba(255, 255, 255, 0.3)';
  progressBarContainer.style.borderRadius = '5px';
  progressBarContainer.style.position = 'relative';
  progressBarContainer.userSelect = 'none';
  playerContainer.appendChild(progressBarContainer);
  
  // Create the progress bar itself
  const progressBar = document.createElement('div');
  progressBar.style.width = '0%';
  progressBar.style.height = '100%';
  progressBar.style.backgroundColor = 'white';
  progressBar.style.borderRadius = '5px';
  progressBar.userSelect = 'none';
  progressBarContainer.appendChild(progressBar);
  
  // Create the time display
  const timeDisplay = document.createElement('p');
  timeDisplay.style.fontSize = '12px';
  timeDisplay.style.display = 'flex';
  timeDisplay.style.justifyContent = 'space-between';
  timeDisplay.style.marginTop = '5px';
  timeDisplay.userSelect = 'none';
  playerContainer.appendChild(timeDisplay);
  
  const currentTimeDisplay = document.createElement('span');
  currentTimeDisplay.textContent = '0:00';
  currentTimeDisplay.userSelect = 'none';
  timeDisplay.appendChild(currentTimeDisplay);
  
  const durationDisplay = document.createElement('span');
  durationDisplay.textContent = '-0:00';
  durationDisplay.userSelect = 'none';
  timeDisplay.appendChild(durationDisplay);
  
  // Play/Pause functionality
  let isPlaying = false;
  
  playButton.addEventListener('click', () => {
    if (isPlaying) {
      audio3.pause();
      playButton.innerHTML = '&#9658;'; // Play icon
    } else {
      audio3.play();
      playButton.innerHTML = '&#10073;&#10073;'; // Pause icon
    }
    isPlaying = !isPlaying;
  });
  
  // Update the progress bar as the song plays
  audio3.addEventListener('timeupdate', () => {
    const progressPercent = (audio3.currentTime / audio3.duration) * 100;
    progressBar.style.width = progressPercent + '%';
  
    // Update current time display
    currentTimeDisplay.textContent = formatTime(audio3.currentTime);
  
    // Update duration display
    const timeRemaining = audio3.duration - audio3.currentTime;
    durationDisplay.textContent = '-' + formatTime(timeRemaining);
  });
  
  // Format time in minutes:seconds
  function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}
  
  
  // Load the current song
  function loadSong(songIndex) {
      const song = songs[songIndex];
      
      // Set song title and artist
      songTitle.textContent = song.title;
      artistName.textContent = song.artist;
  
      // Set audio source and album art
      audio3.src = song.audioSrc;
      albumArt.src = song.albumArt;
  
      // Reset play button and progress bar
      playButton.innerHTML = '&#9658;'; // Set to play icon
      progressBar.style.width = '0%'; // Reset progress bar
      currentTimeDisplay.textContent = '0:00'; // Reset current time
      durationDisplay.textContent = '-0:00'; // Reset duration
      isPlaying = false; // Reset playing state
  
      // Play the song automatically
      audio3.play(); // Start playing the loaded song
      playButton.innerHTML = '&#10073;&#10073;'; // Update play button to pause icon (since music is playing)
      isPlaying = true; // Set playing state to true
  
      // Update duration display after loading the song
      durationDisplay.textContent = '-'; // Reset the display initially
      //audio3.load(); // Load the new audio source
  }
  
  // Check if the song has ended and load the next song
  audio3.addEventListener('ended', () => {
      currentSongIndex = (currentSongIndex + 1) % songs.length; // Move to the next song
      loadSong(currentSongIndex); // Load the next song
  });
  
  // Update duration display after loading the song
  audio3.addEventListener('loadedmetadata', () => {
      durationDisplay.textContent = '-' + formatTime(audio3.duration);
  });
  
  
  // Next song
  nextButton.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length; // Loop to first song after the last
    loadSong(currentSongIndex);
    audio3.play();
    playButton.innerHTML = '&#10073;&#10073;'; // Pause icon
    isPlaying = true;
  });
  
  // Previous song
  prevButton.addEventListener('click', () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length; // Loop to last song if on the first
    loadSong(currentSongIndex);
    audio3.play();
    playButton.innerHTML = '&#10073;&#10073;'; // Pause icon
    isPlaying = true;
  });
  
  
  // Ensure the container has absolute or fixed positioning
  playerContainer.style.position = 'absolute';
  
  // Variables to track dragging state
  let isDragging = false;
  let offsetX, offsetY;
  
  // Mouse down event to start dragging
  playerContainer.addEventListener('mousedown', (e) => {
    isDragging = true;
    // Calculate the offset between mouse click position and player container's position
    offsetX = e.clientX - playerContainer.offsetLeft;
    offsetY = e.clientY - playerContainer.offsetTop;
    playerContainer.style.cursor = 'grabbing'; // Change cursor to grabbing while dragging
  });
  
  // Mouse move event to drag the container
  document.addEventListener('mousemove', (e) => {
    if (isDragging) {
      // Update player container position based on mouse movement
      playerContainer.style.left = `${e.clientX - offsetX}px`;
      playerContainer.style.top = `${e.clientY - offsetY}px`;
      
    }
  });
  
// Mouse up event to stop dragging
document.addEventListener('mouseup', () => {
    isDragging = false;
    playerContainer.style.cursor = 'move'; // Revert cursor to move after dragging
  });
  
  // Add a small image to the corner of the player
  const cornerImage = document.createElement('img');
  cornerImage.style.position = 'absolute';
  cornerImage.style.bottom = '10px'; // Positioned at the bottom corner
  cornerImage.style.left = '10px';  // Positioned at the right corner
  cornerImage.style.width = '30px';  // Set width of the image
  cornerImage.style.height = '30px'; // Set height of the image
  cornerImage.style.cursor = 'pointer'; // Add pointer cursor for interaction
  cornerImage.src = 'https://i.imgur.com/If5RB3q.jpeg'; // Add your image source here
  playerContainer.appendChild(cornerImage);
//#startcode

// Create the volume slider container
const volumeSliderContainer = document.createElement('div');
volumeSliderContainer.style.marginTop = '10px';
document.querySelector('#theme_picker').appendChild(volumeSliderContainer);

// Create a new text node
const textNode = document.createTextNode("Volume Control");

// Append the text node to the parent element
document.querySelector('#theme_picker').appendChild(textNode);

// Create the volume slider
const volumeSlider = document.createElement('input');
volumeSlider.type = 'range';
volumeSlider.min = '0';
volumeSlider.max = '1';
volumeSlider.step = '0.01';
volumeSlider.value = audio3.volume; // Set the initial volume
volumeSlider.style.width = '18.5%';
volumeSlider.style.marginTop = '5px';
volumeSliderContainer.appendChild(volumeSlider);

// Volume change functionality
volumeSlider.addEventListener('input', () => {
  audio3.volume = volumeSlider.value;
});

  
  // Load the first song initially
  loadSong(currentSongIndex);

  /**
 * Updates the global playlist and starts playing from the first song of the new list.
 * @param {Array<Object>} newSongs - Array of song objects [{ title, artist, audioSrc, albumArt }]
 */
function updatePlaylist(newSongs) {
  if (!Array.isArray(newSongs) || newSongs.length === 0) {
    console.error("Please provide a valid, non-empty array of song objects.");
    return;
  }

  // Update global songs array
  songs = newSongs;
  currentSongIndex = 0;

  // Load and play the first song in the new playlist
  loadSong(currentSongIndex);
}

// Expose function globally
window.updatePlaylist = updatePlaylist;

//endcode