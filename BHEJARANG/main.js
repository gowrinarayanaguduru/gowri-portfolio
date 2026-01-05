const btn = document.querySelector('.talk')
const content = document.querySelector('.content')


function speak(text){
    const text_speak = new SpeechSynthesisUtterance(text);

    text_speak.rate = 1;
    text_speak.volume = 2;
   text_speak.pitch = 0.7;

    window.speechSynthesis.speak(text_speak);
}

function wishMe(){
    var day = new Date();
    var hour = day.getHours();

    if(hour>=0 && hour<12){
        speak("Good Morning Master...")
    }

    else if(hour>12 && hour<17){
        speak("Good Afternoon Master...")
    }

    else{
        speak("Good Evenining Master...")
    }

}
console.log("develped and designed by GUDURU GOWRI NARAYANA")

window.addEventListener('load', ()=>{
    speak("hello..............I'm PC assista................................................... i'm Initializing please wait a while time....................................................................................now i'am ready............................................................");
    wishMe();
});

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition =  new SpeechRecognition();
recognition.onresult = (event)=>{
    const currentIndex = event.resultIndex;
    const transcript = event.results[currentIndex][0].transcript;
    content.textContent = transcript;
    takeCommand(transcript.toLowerCase());
}
btn.addEventListener('click', ()=>{
    content.textContent = "<|Tell me...."
    recognition.start();
})
function takeCommand(message){
    if(message.includes('hey') || message.includes('hello')){
        speak("Hello Sir, Iam Bhejarang virtual assistant How May I Help You?");
    }
    else if (message.includes('hello')) {
  speak("Hello Sir, Iam Bhejarang vertual assistant How May I Help You")
}  
else if (message.includes('who invented you')) {
  speak("Mister G  GOuRI NARAYANA sir invented me");
  window.alert("Mr. GUDURU GOWRI NARAYANA");
}
else if (message.includes('what is computer')) {
      speak(" A computer is a machine that can be programmed to perform a set of arithmetic or logical operations automatically. Computers have become an integral part of our lives. They are used in almost every field, from medicine and space exploration to business and communication.");
      window.alert("A computer is a machine that can be programmed to perform a set of arithmetic or logical operations automatically. Computers have become an integral part of our lives. They are used in almost every field, from medicine and space exploration to business and communication");
    }else if (message.includes('what is a computer')) {
  speak(" A computer is a machine that can be programmed to perform a set of arithmetic or logical operations automatically. Computers have become an integral part of our lives. They are used in almost every field, from medicine and space exploration to business and communication.");
  window.alert("A computer is a machine that can be programmed to perform a set of arithmetic or logical operations automatically. Computers have become an integral part of our lives. They are used in almost every field, from medicine and space exploration to business and communication");
}else if (message.includes('who was alexander the great')) {
  speak("alexander the great was a king of macedonia who created one of the largest empires in ancient history. born in 356 bc, he conquered much of the known world by the age of 30, including persia, egypt, and parts of india. he is known for his military genius and the spread of greek culture.");
  window.alert("alexander the great was a king of macedonia who created one of the largest empires in ancient history. born in 356 bc, he conquered much of the known world by the age of 30, including persia, egypt, and parts of india. he is known for his military genius and the spread of greek culture");
}
else if (message.includes('what is democracy')) {
  speak("democracy is a form of government in which power is vested in the hands of the people. it typically features free and fair elections, the rule of law, and protection of fundamental rights and freedoms. in a democracy, citizens have the power to elect their leaders and participate in decision-making processes.");
  window.alert("democracy is a form of government in which power is vested in the hands of the people. it typically features free and fair elections, the rule of law, and protection of fundamental rights and freedoms. in a democracy, citizens have the power to elect their leaders and participate in decision-making processes");
}
else if (message.includes('what is a function in mathematics')) {
  speak("In mathematics, a function is a relation between a set of inputs and a set of possible outputs where each input is related to exactly one output. Functions are often denoted by f(x), where x is the input and f(x) is the output.");
  window.alert("In mathematics, a function is a relation between a set of inputs and a set of possible outputs where each input is related to exactly one output. Functions are often denoted by f(x), where x is the input and f(x) is the output");
}

else if (message.includes('what is a logarithmic function')) {
  speak("A logarithmic function is the inverse of an exponential function and is defined by the logarithm. For a base b, the logarithmic function is written as log_b(x), and it represents the exponent to which the base must be raised to produce x. For example, log_10(100) = 2 because 10^2 = 100.");
  window.alert("A logarithmic function is the inverse of an exponential function and is defined by the logarithm. For a base b, the logarithmic function is written as log_b(x), and it represents the exponent to which the base must be raised to produce x. For example, log_10(100) = 2 because 10^2 = 100");
}

else if (message.includes('what is an arithmetic sequence')) {
  speak("An arithmetic sequence is a sequence of numbers in which the difference of any two successive members is a constant, called the common difference. For example, the sequence 2, 5, 8, 11, 14 is an arithmetic sequence with a common difference of 3.");
  window.alert("An arithmetic sequence is a sequence of numbers in which the difference of any two successive members is a constant, called the common difference. For example, the sequence 2, 5, 8, 11, 14 is an arithmetic sequence with a common difference of 3");
}
else if (message.includes('what is a real number')) {
  speak("A real number is any value that represents a quantity along a continuous line. Real numbers include all the rational and irrational numbers. They can be positive, negative, or zero.");
  window.alert("A real number is any value that represents a quantity along a continuous line. Real numbers include all the rational and irrational numbers. They can be positive, negative, or zero");
}

else if (message.includes('what is an imaginary number')) {
  speak("An imaginary number is a number that, when squared, gives a negative result. The imaginary unit is denoted as i, where i² = -1. Imaginary numbers are used in complex numbers, which have both real and imaginary parts.");
  window.alert("An imaginary number is a number that, when squared, gives a negative result. The imaginary unit is denoted as i, where i² = -1. Imaginary numbers are used in complex numbers, which have both real and imaginary parts");
}

else if (message.includes('what is a probability density function')) {
  speak("A probability density function (PDF) is a function that describes the likelihood of a random variable taking on a given value. The integral of a PDF over a given interval represents the probability that the variable falls within that interval.");
  window.alert("A probability density function (PDF) is a function that describes the likelihood of a random variable taking on a given value. The integral of a PDF over a given interval represents the probability that the variable falls within that interval");
}
else if (message.includes('what is a gaming console')) {
  speak("a gaming console is a specialized computer system designed primarily for playing video games. it typically consists of a central processing unit (cpu), graphics processing unit (gpu), memory, and storage, housed in a dedicated console unit. popular gaming consoles include the playstation, xbox, and nintendo switch.");
  window.alert("a gaming console is a specialized computer system designed primarily for playing video games. it typically consists of a central processing unit (cpu), graphics processing unit (gpu), memory, and storage, housed in a dedicated console unit. popular gaming consoles include the playstation, xbox, and nintendo switch");
}

else if (message.includes('what is a pc game')) {
  speak("a pc game is a video game that is played on a personal computer rather than a dedicated gaming console or arcade machine. pc games can be distributed on physical media or digitally through platforms like steam, epic games store, and gog.");
  window.alert("a pc game is a video game that is played on a personal computer rather than a dedicated gaming console or arcade machine. pc games can be distributed on physical media or digitally through platforms like steam, epic games store, and gog.");
}

else if (message.includes('what is a mobile game')) {
  speak("a mobile game is a video game that is played on mobile devices such as smartphones and tablets. these games are typically available through app stores like google play and the apple app store and are designed for touch screen interfaces.");
  window.alert("a mobile game is a video game that is played on mobile devices such as smartphones and tablets. these games are typically available through app stores like google play and the apple app store and are designed for touch screen interfaces");
}

else if (message.includes('what is a role-playing game (rpg)')) {
  speak("a role-playing game (rpg) is a genre of video games where players assume the roles of characters in a fictional setting. players take control of a character or group of characters and undertake quests, engage in battles, and make decisions that affect the game's story and outcomes.");
  window.alert("a role-playing game (rpg) is a genre of video games where players assume the roles of characters in a fictional setting. players take control of a character or group of characters and undertake quests, engage in battles, and make decisions that affect the game's story and outcomes");
}

else if (message.includes('what is an mmorpg')) {
  speak("an mmorpg, or massively multiplayer online role-playing game, is a type of rpg that allows a large number of players to interact with each other in a virtual world. popular mmorpgs include world of warcraft, final fantasy xiv, and the elder scrolls online.");
  window.alert("an mmorpg, or massively multiplayer online role-playing game, is a type of rpg that allows a large number of players to interact with each other in a virtual world. popular mmorpgs include world of warcraft, final fantasy xiv, and the elder scrolls online");
}

else if (message.includes('what is a first-person shooter (fps)')) {
  speak("a first-person shooter (fps) is a genre of video games that focuses on gun and projectile weapon-based combat from a first-person perspective. the player experiences the game through the eyes of the protagonist. popular fps games include call of duty, halo, and counter-strike.");
  window.alert("a first-person shooter (fps) is a genre of video games that focuses on gun and projectile weapon-based combat from a first-person perspective. the player experiences the game through the eyes of the protagonist. popular fps games include call of duty, halo, and counter-strike");
}

else if (message.includes('what is a sandbox game')) {
  speak("a sandbox game is a type of video game that allows players to explore and interact with an open-ended, dynamic environment. players have a high degree of freedom to create, modify, and experiment within the game world. examples of sandbox games include minecraft and grand theft auto v.");
  window.alert("a sandbox game is a type of video game that allows players to explore and interact with an open-ended, dynamic environment. players have a high degree of freedom to create, modify, and experiment within the game world. examples of sandbox games include minecraft and grand theft auto v");
}
else if (message.includes('what is a moba game')) {
  speak("a moba, or multiplayer online battle arena, is a genre of strategy video games where two teams of players compete to destroy the opponent's base. each player controls a character with unique abilities and works together with their team to achieve objectives. popular moba games include league of legends, dota 2, and smite.");
  window.alert("a sandbox game is a type of video game that allows players to explore and interact with an open-ended, dynamic environment. players have a high degree of freedom to create, modify, and experiment within the game world. examples of sandbox games include minecraft and grand theft auto v");
}
else if (message.includes('what is a video game')) {
  speak("a video game is an electronic game that involves interaction with a user interface to generate visual feedback on a two- or three-dimensional video display device such as a tv screen, computer monitor, or handheld device.");
  window.alert("a video game is an electronic game that involves interaction with a user interface to generate visual feedback on a two- or three-dimensional video display device such as a tv screen, computer monitor, or handheld device");
}

else if (message.includes('what is a gaming console')) {
  speak("a gaming console is a specialized computer system designed primarily for playing video games. it typically consists of a central processing unit (cpu), graphics processing unit (gpu), memory, and storage, housed in a dedicated console unit. popular gaming consoles include the playstation, xbox, and nintendo switch.");
  window.alert("a gaming console is a specialized computer system designed primarily for playing video games. it typically consists of a central processing unit (cpu), graphics processing unit (gpu), memory, and storage, housed in a dedicated console unit. popular gaming consoles include the playstation, xbox, and nintendo switch");
}
else if (message.includes('what is a pc game')) {
  speak("a pc game is a video game that is played on a personal computer rather than a dedicated gaming console or arcade machine. pc games can be distributed on physical media or digitally through platforms like steam, epic games store, and gog.");
  window.alert("a pc game is a video game that is played on a personal computer rather than a dedicated gaming console or arcade machine. pc games can be distributed on physical media or digitally through platforms like steam, epic games store, and gog");
}
else if (message.includes('what is a mobile game')) {
  speak("a mobile game is a video game that is played on mobile devices such as smartphones and tablets. these games are typically available through app stores like google play and the apple app store and are designed for touch screen interfaces.");
  window.alert("a mobile game is a video game that is played on mobile devices such as smartphones and tablets. these games are typically available through app stores like google play and the apple app store and are designed for touch screen interfaces");
}
else if (message.includes('what is a role-playing game (rpg)')) {
  speak("a role-playing game (rpg) is a genre of video games where players assume the roles of characters in a fictional setting. players take control of a character or group of characters and undertake quests, engage in battles, and make decisions that affect the game's story and outcomes.");
  window.alert("a role-playing game (rpg) is a genre of video games where players assume the roles of characters in a fictional setting. players take control of a character or group of characters and undertake quests, engage in battles, and make decisions that affect the game's story and outcomes");
}
else if (message.includes('what is an mmorpg')) {
  speak("an mmorpg, or massively multiplayer online role-playing game, is a type of rpg that allows a large number of players to interact with each other in a virtual world. popular mmorpgs include world of warcraft, final fantasy xiv, and the elder scrolls online.");
  window.alert("an mmorpg, or massively multiplayer online role-playing game, is a type of rpg that allows a large number of players to interact with each other in a virtual world. popular mmorpgs include world of warcraft, final fantasy xiv, and the elder scrolls online");
}
else if (message.includes('what is a first-person shooter (fps)')) {
  speak("a first-person shooter (fps) is a genre of video games that focuses on gun and projectile weapon-based combat from a first-person perspective. the player experiences the game through the eyes of the protagonist. popular fps games include call of duty, halo, and counter-strike.");
  window.alert("a first-person shooter (fps) is a genre of video games that focuses on gun and projectile weapon-based combat from a first-person perspective. the player experiences the game through the eyes of the protagonist. popular fps games include call of duty, halo, and counter-strike");
}
else if (message.includes('what is a sandbox game')) {
  speak("a sandbox game is a type of video game that allows players to explore and interact with an open-ended, dynamic environment. players have a high degree of freedom to create, modify, and experiment within the game world. examples of sandbox games include minecraft and grand theft auto v.");
  window.alert("a sandbox game is a type of video game that allows players to explore and interact with an open-ended, dynamic environment. players have a high degree of freedom to create, modify, and experiment within the game world. examples of sandbox games include minecraft and grand theft auto v");
}
else if (message.includes('what is a multiplayer game')) {
  speak("a multiplayer game is a video game that allows multiple players to interact and compete or cooperate within the same game environment. multiplayer games can be played locally on the same device or online with players from around the world.");
  window.alert("a multiplayer game is a video game that allows multiple players to interact and compete or cooperate within the same game environment. multiplayer games can be played locally on the same device or online with players from around the world.");
}
else if (message.includes('what is virtual reality gaming')) {
  speak("virtual reality gaming involves playing video games using a virtual reality headset and other peripherals to create an immersive, interactive experience. vr gaming allows players to experience games in a 3d environment that responds to their movements and actions.");
  window.alert("virtual reality gaming involves playing video games using a virtual reality headset and other peripherals to create an immersive, interactive experience. vr gaming allows players to experience games in a 3d environment that responds to their movements and actions.");
}
else if (message.includes('what is esports')) {
  speak("esports, or electronic sports, is a form of competitive gaming where professional players and teams compete in organized tournaments and leagues. esports covers a wide range of games, including fps, moba, rts, and fighting games. popular esports titles include league of legends, dota 2, and overwatch.");
  window.alert("esports, or electronic sports, is a form of competitive gaming where professional players and teams compete in organized tournaments and leagues. esports covers a wide range of games, including fps, moba, rts, and fighting games. popular esports titles include league of legends, dota 2, and overwatch.");
}
else if (message.includes('what is a game engine')) {
  speak("a game engine is a software framework used by developers to create and develop video games. it provides a suite of tools and features, such as rendering, physics, input handling, and scripting, to streamline the game development process. popular game engines include unity, unreal engine, and godot.");
  window.alert("a game engine is a software framework used by developers to create and develop video games. it provides a suite of tools and features, such as rendering, physics, input handling, and scripting, to streamline the game development process. popular game engines include unity, unreal engine, and godot.");
}
else if (message.includes('what is game development')) {
  speak("game development is the process of creating video games, encompassing concept generation, design, programming, art creation, sound design, testing, and release. it involves a multidisciplinary team of designers, programmers, artists, and other specialists working together to bring a game to life.");
  window.alert("game development is the process of creating video games, encompassing concept generation, design, programming, art creation, sound design, testing, and release. it involves a multidisciplinary team of designers, programmers, artists, and other specialists working together to bring a game to life.");
}
else if (message.includes('what is a moba game')) {
  speak("a moba, or multiplayer online battle arena, is a genre of strategy video games where two teams of players compete to destroy the opponent's base. each player controls a character with unique abilities and works together with their team to achieve objectives. popular moba games include league of legends, dota 2, and smite.");
  window.alert("a moba, or multiplayer online battle arena, is a genre of strategy video games where two teams of players compete to destroy the opponent's base. each player controls a character with unique abilities and works together with their team to achieve objectives. popular moba games include league of legends, dota 2, and smite.");
}
else if (message.includes('what is an rts game')) {
  speak("an rts, or real-time strategy game, is a genre of video games where players manage resources, build structures, and control units to defeat opponents in real-time. players must make strategic decisions quickly and efficiently. examples of rts games include starcraft, warcraft, and age of empires.");
  window.alert("an rts, or real-time strategy game, is a genre of video games where players manage resources, build structures, and control units to defeat opponents in real-time. players must make strategic decisions quickly and efficiently. examples of rts games include starcraft, warcraft, and age of empires.");
}
else if (message.includes('what is a battle royale game')) {
  speak("a battle royale game is a genre of video games that combines last-man-standing gameplay with survival, exploration, and scavenging elements. players are dropped into a large map and must eliminate others while avoiding being eliminated themselves. popular battle royale games include fortnite, playerunknown's battlegrounds (pubg), and apex legends.");
  window.alert("a battle royale game is a genre of video games that combines last-man-standing gameplay with survival, exploration, and scavenging elements. players are dropped into a large map and must eliminate others while avoiding being eliminated themselves. popular battle royale games include fortnite, playerunknown's battlegrounds (pubg), and apex legends.");
}
else if (message.includes('what is a simulation game')) {
  speak("a simulation game is a genre of video games that simulates real-world activities and experiences. players are often tasked with managing resources, building structures, or controlling vehicles in a realistic manner. examples of simulation games include the sims, flight simulator, and simcity.");
  window.alert("a simulation game is a genre of video games that simulates real-world activities and experiences. players are often tasked with managing resources, building structures, or controlling vehicles in a realistic manner. examples of simulation games include the sims, flight simulator, and simcity.");
}
else if (message.includes('what is a platformer game')) {
  speak("a platformer game is a genre of video games that involves guiding a character across platforms, typically by running, jumping, and avoiding obstacles. the goal is often to reach the end of a level or achieve specific objectives. popular platformer games include super mario bros., sonic the hedgehog, and celeste.");
  window.alert("a platformer game is a genre of video games that involves guiding a character across platforms, typically by running, jumping, and avoiding obstacles. the goal is often to reach the end of a level or achieve specific objectives. popular platformer games include super mario bros., sonic the hedgehog, and celeste.");
}

else if (message.includes('what is an indie game')) {
  speak("an indie game is a video game developed by independent developers or small teams without the financial backing of major game publishers. indie games often focus on innovative gameplay, unique art styles, and creative storytelling. examples of successful indie games include minecraft, hollow knight, and stardew valley.");
  window.alert("an indie game is a video game developed by independent developers or small teams without the financial backing of major game publishers. indie games often focus on innovative gameplay, unique art styles, and creative storytelling. examples of successful indie games include minecraft, hollow knight, and stardew valley.");
}

else if (message.includes('what is a game controller')) {
  speak("a game controller is a device used to interact with video games, typically featuring buttons, joysticks, and triggers. controllers come in various forms, including gamepads, joysticks, and steering wheels. they are designed to provide precise control and enhance the gaming experience.");
  window.alert("a game controller is a device used to interact with video games, typically featuring buttons, joysticks, and triggers. controllers come in various forms, including gamepads, joysticks, and steering wheels. they are designed to provide precise control and enhance the gaming experience.");
}

else if (message.includes('what is a game mod')) {
  speak("a game mod, or modification, is a user-created alteration or addition to a video game. mods can change gameplay mechanics, add new content, or improve graphics. they are often created by the gaming community and can significantly extend the life and enjoyment of a game.");
  window.alert("a game mod, or modification, is a user-created alteration or addition to a video game. mods can change gameplay mechanics, add new content, or improve graphics. they are often created by the gaming community and can significantly extend the life and enjoyment of a game.");
}

else if (message.includes('what is cross-platform gaming')) {
  speak("cross-platform gaming refers to the ability to play a video game with others regardless of the platform they are using, such as pc, console, or mobile devices. it allows players to connect and compete with friends on different platforms. examples of cross-platform games include fortnite, rocket league, and minecraft.");
  window.alert("cross-platform gaming refers to the ability to play a video game with others regardless of the platform they are using, such as pc, console, or mobile devices. it allows players to connect and compete with friends on different platforms. examples of cross-platform games include fortnite, rocket league, and minecraft.");
}

else if (message.includes('what is a puzzle game')) {
  speak("a puzzle game is a genre of video games that emphasizes puzzle-solving. the types of puzzles can include logic, strategy, word completion, pattern recognition, sequence solving, and more. popular puzzle games include tetris, portal, and candy crush saga.");
  window.alert("a puzzle game is a genre of video games that emphasizes puzzle-solving. the types of puzzles can include logic, strategy, word completion, pattern recognition, sequence solving, and more. popular puzzle games include tetris, portal, and candy crush saga.");
}

else if (message.includes('what is an open-world game')) {
  speak("an open-world game is a type of video game where players can roam freely in a virtual world and have a high degree of freedom to choose how to approach objectives. examples of open-world games include the legend of zelda: breath of the wild, the witcher 3: wild hunt, and grand theft auto v.");
  window.alert("an open-world game is a type of video game where players can roam freely in a virtual world and have a high degree of freedom to choose how to approach objectives. examples of open-world games include the legend of zelda: breath of the wild, the witcher 3: wild hunt, and grand theft auto v.");
}

else if (message.includes('what is a stealth game')) {
  speak("a stealth game is a genre of video games that emphasizes avoiding detection by enemies and using stealth tactics to accomplish objectives. players often use stealth mechanics to navigate the game environment. examples include metal gear solid, splinter cell, and dishonored.");
  window.alert("a stealth game is a genre of video games that emphasizes avoiding detection by enemies and using stealth tactics to accomplish objectives. players often use stealth mechanics to navigate the game environment. examples include metal gear solid, splinter cell, and dishonored.");
}

else if (message.includes('what is a rhythm game')) {
  speak("a rhythm game is a genre of video games that challenges players to press buttons or perform actions in time with music and rhythm. the gameplay usually involves matching patterns or sequences. popular rhythm games include dance dance revolution, guitar hero, and beat saber.");
  window.alert("a rhythm game is a genre of video games that challenges players to press buttons or perform actions in time with music and rhythm. the gameplay usually involves matching patterns or sequences. popular rhythm games include dance dance revolution, guitar hero, and beat saber.");
}

else if (message.includes('what is an adventure game')) {
  speak("an adventure game is a genre of video games that focuses on exploration, story-driven experiences, and puzzle-solving. these games often involve interacting with characters, collecting items, and completing quests. examples include the legend of zelda series, uncharted, and monkey island.");
  window.alert("an adventure game is a genre of video games that focuses on exploration, story-driven experiences, and puzzle-solving. these games often involve interacting with characters, collecting items, and completing quests. examples include the legend of zelda series, uncharted, and monkey island.");
}

else if (message.includes('what is a survival game')) {
  speak("a survival game is a genre of video games where players must survive in hostile environments, often by gathering resources, crafting tools and shelter, and managing hunger and health. popular survival games include minecraft, rust, and the forest.");
  window.alert("a survival game is a genre of video games where players must survive in hostile environments, often by gathering resources, crafting tools and shelter, and managing hunger and health. popular survival games include minecraft, rust, and the forest.");
}

else if (message.includes('what is a hack and slash game')) {
  speak("a hack and slash game is a genre of video games that emphasizes combat with melee weapons, such as swords and axes. gameplay typically involves fighting through hordes of enemies using fast-paced, button-mashing combat. examples include diablo, devil may cry, and god of war.");
  window.alert("a hack and slash game is a genre of video games that emphasizes combat with melee weapons, such as swords and axes. gameplay typically involves fighting through hordes of enemies using fast-paced, button-mashing combat. examples include diablo, devil may cry, and god of war.");
}
else if (message.includes('what is a point-and-click game')) {
  speak("a point-and-click game is a genre of adventure games where players interact with the game environment and solve puzzles by pointing and clicking with a mouse or other pointing device. these games often involve exploring, finding items, and using them to progress. examples include the secret of monkey island, grim fandango, and sam & max.");
  window.alert("a point-and-click game is a genre of adventure games where players interact with the game environment and solve puzzles by pointing and clicking with a mouse or other pointing device. these games often involve exploring, finding items, and using them to progress. examples include the secret of monkey island, grim fandango, and sam & max.");
}

else if (message.includes('what is a fighting game')) {
  speak("a fighting game is a genre of video games that involves combat between two characters, controlled by players or the computer. players use a variety of attacks and moves to deplete their opponent's health bar. examples include street fighter, mortal kombat, and tekken.");
  window.alert("a fighting game is a genre of video games that involves combat between two characters, controlled by players or the computer. players use a variety of attacks and moves to deplete their opponent's health bar. examples include street fighter, mortal kombat, and tekken.");
}

else if (message.includes('what is an action-adventure game')) {
  speak("an action-adventure game is a genre of video games that combines elements of both action and adventure genres. these games typically involve exploration, puzzle-solving, and combat. examples include the legend of zelda, tomb raider, and assassin's creed.");
  window.alert("an action-adventure game is a genre of video games that combines elements of both action and adventure genres. these games typically involve exploration, puzzle-solving, and combat. examples include the legend of zelda, tomb raider, and assassin's creed.");
}

else if (message.includes('who was jawaharlal nehru')) {
  speak("jawaharlal nehru was the first prime minister of independent india, serving from 1947 until his death in 1964. he was a key leader of the indian national congress and a close associate of mahatma gandhi. nehru played a significant role in shaping modern india's political and social structure.");
  window.alert("jawaharlal nehru was the first prime minister of independent india, serving from 1947 until his death in 1964. he was a key leader of the indian national congress and a close associate of mahatma gandhi. nehru played a significant role in shaping modern india's political and social structure.");
}

else if (message.includes('what was the indian independence act of 1947')) {
  speak("the indian independence act of 1947 was an act of the british parliament that granted independence to india and pakistan, leading to the partition of british india. the act marked the end of british rule and the establishment of two sovereign nations, india and pakistan, on august 15, 1947.");
  window.alert("the indian independence act of 1947 was an act of the british parliament that granted independence to india and pakistan, leading to the partition of british india. the act marked the end of british rule and the establishment of two sovereign nations, india and pakistan, on august 15, 1947.");
}

else if (message.includes('who was sardar vallabhbhai patel')) {
  speak("sardar vallabhbhai patel was an indian statesman and the first deputy prime minister and home minister of india. he played a crucial role in the integration of over 500 princely states into the indian union after independence. patel is often referred to as the 'iron man of india' for his strong leadership.");
  window.alert("sardar vallabhbhai patel was an indian statesman and the first deputy prime minister and home minister of india. he played a crucial role in the integration of over 500 princely states into the indian union after independence. patel is often referred to as the 'iron man of india' for his strong leadership.");
}

else if (message.includes('what was the quit india movement')) {
  speak("the quit india movement, launched by the indian national congress under the leadership of mahatma gandhi in august 1942, was a mass protest demanding an end to british rule in india. the movement called for immediate independence and led to widespread civil disobedience and strikes across the country.");
  window.alert("the quit india movement, launched by the indian national congress under the leadership of mahatma gandhi in august 1942, was a mass protest demanding an end to british rule in india. the movement called for immediate independence and led to widespread civil disobedience and strikes across the country.");
}

else if (message.includes('who was indira gandhi')) {
  speak("indira gandhi was the first and, to date, the only female prime minister of india. she served as prime minister from 1966 to 1977 and again from 1980 until her assassination in 1984. indira gandhi was known for her centralizing policies and the imposition of emergency rule from 1975 to 1977.");
  window.alert("indira gandhi was the first and, to date, the only female prime minister of india. she served as prime minister from 1966 to 1977 and again from 1980 until her assassination in 1984. indira gandhi was known for her centralizing policies and the imposition of emergency rule from 1975 to 1977.");
}

else if (message.includes('what was the emergency in india')) {
  speak("the emergency refers to a 21-month period from 1975 to 1977 when prime minister indira gandhi declared a state of emergency across india, citing internal disturbances. during this time, civil liberties were suspended, the press was censored, and political opponents were imprisoned.");
  window.alert("the emergency refers to a 21-month period from 1975 to 1977 when prime minister indira gandhi declared a state of emergency across india, citing internal disturbances. during this time, civil liberties were suspended, the press was censored, and political opponents were imprisoned.");
}

else if (message.includes('who was rajiv gandhi')) {
  speak("rajiv gandhi was the sixth prime minister of india, serving from 1984 to 1989. he became prime minister after the assassination of his mother, indira gandhi. rajiv gandhi is credited with initiating economic liberalization and modernization in india. he was assassinated in 1991.");
  window.alert("rajiv gandhi was the sixth prime minister of india, serving from 1984 to 1989. he became prime minister after the assassination of his mother, indira gandhi. rajiv gandhi is credited with initiating economic liberalization and modernization in india. he was assassinated in 1991.");
}

else if (message.includes('what was the green revolution in india')) {
  speak("the green revolution in india was a period during the 1960s and 1970s when the country underwent significant agricultural transformation through the adoption of high-yielding variety (hyv) seeds, chemical fertilizers, and advanced irrigation techniques. this movement led to increased agricultural production and food security.");
  window.alert("the green revolution in india was a period during the 1960s and 1970s when the country underwent significant agricultural transformation through the adoption of high-yielding variety (hyv) seeds, chemical fertilizers, and advanced irrigation techniques. this movement led to increased agricultural production and food security.");
}

else if (message.includes('who was dr. b.r. ambedkar')) {
  speak("dr. b.r. ambedkar was an indian jurist, economist, and social reformer who played a key role in drafting the constitution of india. he was a leading advocate for the rights of dalits (formerly known as untouchables) and served as the country's first law minister. ambedkar is also known as the father of the indian constitution.");
  window.alert("dr. b.r. ambedkar was an indian jurist, economist, and social reformer who played a key role in drafting the constitution of india. he was a leading advocate for the rights of dalits (formerly known as untouchables) and served as the country's first law minister. ambedkar is also known as the father of the indian constitution.");
}

else if (message.includes('what was the non cooperation movement')) {
  speak("the non-cooperation movement was a significant phase of the indian independence struggle led by mahatma gandhi. launched in 1920, it aimed to resist british rule through non-violent means, including the boycott of british goods, institutions, and services. the movement marked the first mass-scale participation of indians in the freedom struggle.");
  window.alert("the non-cooperation movement was a significant phase of the indian independence struggle led by mahatma gandhi. launched in 1920, it aimed to resist british rule through non-violent means, including the boycott of british goods, institutions, and services. the movement marked the first mass-scale participation of indians in the freedom struggle.");
}

else if (message.includes('who was lal bahadur shastri')) {
  speak("lal bahadur shastri was the second prime minister of india, serving from 1964 to 1966. he is known for his leadership during the indo-pakistan war of 1965 and for his popular slogan 'jai jawan jai kisan,' which emphasized the importance of soldiers and farmers. shastri promoted the green revolution and aimed to boost india's agricultural production.");
  window.alert("lal bahadur shastri was the second prime minister of india, serving from 1964 to 1966. he is known for his leadership during the indo-pakistan war of 1965 and for his popular slogan 'jai jawan jai kisan,' which emphasized the importance of soldiers and farmers. shastri promoted the green revolution and aimed to boost india's agricultural production.");
}

else if (message.includes('thank you')) {
  speak("welcome sir.");
  window.alert("welcome sir.");
}

else if (message.includes('what was the salt march')) {
  speak("the salt march, also known as the dandi march, was a non-violent protest against the british salt monopoly in india, led by mahatma gandhi in 1930. gandhi and his followers marched 240 miles from sabarmati ashram to the coastal village of dandi to produce salt from seawater, defying british laws. the march became a significant event in the indian independence movement.");
  window.alert("the salt march, also known as the dandi march, was a non-violent protest against the british salt monopoly in india, led by mahatma gandhi in 1930. gandhi and his followers marched 240 miles from sabarmati ashram to the coastal village of dandi to produce salt from seawater, defying british laws. the march became a significant event in the indian independence movement.");
}

else if (message.includes('who was subhas chandra bose')) {
  speak("subhas chandra bose was an indian nationalist leader who sought to gain india's independence from british rule through more militant means. he formed the indian national army (ina) and sought assistance from axis powers during world war ii. bose is remembered for his slogan 'give me blood, and i will give you freedom.'");
  window.alert("subhas chandra bose was an indian nationalist leader who sought to gain india's independence from british rule through more militant means. he formed the indian national army (ina) and sought assistance from axis powers during world war ii. bose is remembered for his slogan 'give me blood, and i will give you freedom.'");
}

else if (message.includes('what is the significance of august 15 in india')) {
  speak("august 15 is celebrated as independence day in india, commemorating the country's independence from british rule in 1947. it marks the end of nearly 200 years of british colonialism and the birth of india as a sovereign nation. the day is celebrated with flag hoisting ceremonies, parades, and cultural events.");
  window.alert("august 15 is celebrated as independence day in india, commemorating the country's independence from british rule in 1947. it marks the end of nearly 200 years of british colonialism and the birth of india as a sovereign nation. the day is celebrated with flag hoisting ceremonies, parades, and cultural events.");
}

else if (message.includes('who was maulana abul kalam azad')) {
  speak("maulana abul kalam azad was an indian scholar, freedom fighter, and senior leader of the indian national congress. he played a significant role in the indian independence movement and served as india's first minister of education. azad was a strong advocate for hindu-muslim unity and contributed to the establishment of a secular india.");
  window.alert("maulana abul kalam azad was an indian scholar, freedom fighter, and senior leader of the indian national congress. he played a significant role in the indian independence movement and served as india's first minister of education. azad was a strong advocate for hindu-muslim unity and contributed to the establishment of a secular india.");
}

else if (message.includes('what is a collectible card game (ccg)')) {
  speak("a collectible card game (ccg) is a type of game where players build decks from a pool of available cards and compete against each other using those decks. the cards represent various characters, spells, and abilities. examples include magic: the gathering, hearthstone, and gwent.");
  window.alert("a collectible card game (ccg) is a type of game where players build decks from a pool of available cards and compete against each other using those decks. the cards represent various characters, spells, and abilities. examples include magic: the gathering, hearthstone, and gwent.");
}

else if (message.includes('what is a visual novel')) {
  speak("a visual novel is a genre of interactive storytelling game that features static graphics, usually with anime-style art, and focuses on narrative and character development. players read the story and make choices that can affect the outcome. examples include phoenix wright: ace attorney, clannad, and steins;gate.");
  window.alert("a visual novel is a genre of interactive storytelling game that features static graphics, usually with anime-style art, and focuses on narrative and character development. players read the story and make choices that can affect the outcome. examples include phoenix wright: ace attorney, clannad, and steins;gate.");
}
else if (message.includes('what is a racing game')) {
  speak("a racing game is a genre of video games where players compete in races using vehicles such as cars, motorcycles, boats, or aircraft. the goal is to finish the race in the shortest amount of time. examples include mario kart, gran turismo, and need for speed.");
  window.alert("a racing game is a genre of video games where players compete in races using vehicles such as cars, motorcycles, boats, or aircraft. the goal is to finish the race in the shortest amount of time. examples include mario kart, gran turismo, and need for speed.");
}

else if (message.includes('what is a tower defense game')) {
  speak("a tower defense game is a genre of strategy video games where players must defend a base or territory from waves of enemies by placing defensive structures, or towers, along their path. examples include plants vs. zombies, bloons td, and defense grid.");
  window.alert("a tower defense game is a genre of strategy video games where players must defend a base or territory from waves of enemies by placing defensive structures, or towers, along their path. examples include plants vs. zombies, bloons td, and defense grid.");
}

else if (message.includes('what is a bullet hell game')) {
  speak("a bullet hell game, also known as a danmaku game, is a subgenre of shoot 'em up games where the screen is filled with complex patterns of enemy projectiles, and players must navigate through them to avoid getting hit. examples include touhou project, ikaruga, and enter the gungeon.");
  window.alert("a bullet hell game, also known as a danmaku game, is a subgenre of shoot 'em up games where the screen is filled with complex patterns of enemy projectiles, and players must navigate through them to avoid getting hit. examples include touhou project, ikaruga, and enter the gungeon.");
}

else if (message.includes('what is cloud gaming')) {
  speak("cloud gaming is a technology that allows players to stream video games over the internet, rather than running them on a local device. this enables players to access high-quality games on various devices without the need for powerful hardware. services like google stadia, geforce now, and xbox cloud gaming are examples of cloud gaming platforms.");
  window.alert("cloud gaming is a technology that allows players to stream video games over the internet, rather than running them on a local device. this enables players to access high-quality games on various devices without the need for powerful hardware. services like google stadia, geforce now, and xbox cloud gaming are examples of cloud gaming platforms.");
}

else if (message.includes('what is a loot box in gaming')) {
  speak("a loot box is a virtual item in video games that can be purchased or earned, containing random rewards such as in-game items, characters, or skins. loot boxes are often used as a form of monetization in games, but they have also been the subject of controversy due to concerns about gambling and player spending.");
  window.alert("a loot box is a virtual item in video games that can be purchased or earned, containing random rewards such as in-game items, characters, or skins. loot boxes are often used as a form of monetization in games, but they have also been the subject of controversy due to concerns about gambling and player spending.");
}

else if (message.includes('what is a speedrun in gaming')) {
  speak("a speedrun is a playthrough of a video game with the goal of completing it as quickly as possible. players, known as speedrunners, often use strategies, glitches, and optimizations to achieve the fastest times. speedrunning has become a popular competitive and community-driven activity in the gaming world.");
  window.alert("a speedrun is a playthrough of a video game with the goal of completing it as quickly as possible. players, known as speedrunners, often use strategies, glitches, and optimizations to achieve the fastest times. speedrunning has become a popular competitive and community-driven activity in the gaming world.");
}

else if (message.includes('what is a walkthrough in gaming')) {
  speak("a walkthrough is a guide or set of instructions that helps players complete a video game, providing step-by-step directions, tips, and strategies. walkthroughs can be found in written form, videos, or interactive maps, and are often used to help players overcome difficult sections of a game.");
  window.alert("a walkthrough is a guide or set of instructions that helps players complete a video game, providing step-by-step directions, tips, and strategies. walkthroughs can be found in written form, videos, or interactive maps, and are often used to help players overcome difficult sections of a game.");
}

else if (message.includes('what is in-game currency')) {
  speak("in-game currency is a virtual currency used within a video game to purchase items, upgrades, and other content. players can earn in-game currency through gameplay or purchase it with real money. examples of in-game currencies include v-bucks in fortnite, gold in world of warcraft, and coins in fifa.");
  window.alert("in-game currency is a virtual currency used within a video game to purchase items, upgrades, and other content. players can earn in-game currency through gameplay or purchase it with real money. examples of in-game currencies include v-bucks in fortnite, gold in world of warcraft, and coins in fifa.");
}
else if (message.includes('what is an rts game')) {
  speak("an rts, or real-time strategy game, is a genre of video games where players manage resources, build structures, and control units to defeat opponents in real-time. players must make strategic decisions quickly and efficiently. examples of rts games include starcraft, warcraft, and age of empires.");
  window.alert("an rts, or real-time strategy game, is a genre of video games where players manage resources, build structures, and control units to defeat opponents in real-time. players must make strategic decisions quickly and efficiently. examples of rts games include starcraft, warcraft, and age of empires.");
}

else if (message.includes('what is a multiplayer game')) {
  speak("a multiplayer game is a video game that allows multiple players to interact and compete or cooperate within the same game environment. multiplayer games can be played locally on the same device or online with players from around the world.");
  window.alert("a multiplayer game is a video game that allows multiple players to interact and compete or cooperate within the same game environment. multiplayer games can be played locally on the same device or online with players from around the world.");
}

else if (message.includes('what is virtual reality gaming')) {
  speak("virtual reality gaming involves playing video games using a virtual reality headset and other peripherals to create an immersive, interactive experience. vr gaming allows players to experience games in a 3d environment that responds to their movements and actions.");
  window.alert("virtual reality gaming involves playing video games using a virtual reality headset and other peripherals to create an immersive, interactive experience. vr gaming allows players to experience games in a 3d environment that responds to their movements and actions.");
}

else if (message.includes('what is esports')) {
  speak("esports, or electronic sports, is a form of competitive gaming where professional players and teams compete in organized tournaments and leagues. esports covers a wide range of games, including fps, moba, rts, and fighting games. popular esports titles include league of legends, dota 2, and overwatch.");
  window.alert("esports, or electronic sports, is a form of competitive gaming where professional players and teams compete in organized tournaments and leagues. esports covers a wide range of games, including fps, moba, rts, and fighting games. popular esports titles include league of legends, dota 2, and overwatch.");
}

else if (message.includes('what is a game engine')) {
  speak("a game engine is a software framework used by developers to create and develop video games. it provides a suite of tools and features, such as rendering, physics, input handling, and scripting, to streamline the game development process. popular game engines include unity, unreal engine, and godot.");
  window.alert("a game engine is a software framework used by developers to create and develop video games. it provides a suite of tools and features, such as rendering, physics, input handling, and scripting, to streamline the game development process. popular game engines include unity, unreal engine, and godot.");
}

else if (message.includes('what is game development')) {
  speak("game development is the process of creating video games, encompassing concept generation, design, programming, art creation, sound design, testing, and release. it involves a multidisciplinary team of designers, programmers, artists, and other specialists working together to bring a game to life.");
  window.alert("game development is the process of creating video games, encompassing concept generation, design, programming, art creation, sound design, testing, and release. it involves a multidisciplinary team of designers, programmers, artists, and other specialists working together to bring a game to life.");
}

else if (message.includes('what is a hypothesis test')) {
  speak("A hypothesis test is a statistical method used to make inferences or draw conclusions about a population based on sample data. It involves testing an initial assumption (the null hypothesis) against an alternative hypothesis, using a significance level to decide whether to reject the null hypothesis.");
  window.alert("A hypothesis test is a statistical method used to make inferences or draw conclusions about a population based on sample data. It involves testing an initial assumption (the null hypothesis) against an alternative hypothesis, using a significance level to decide whether to reject the null hypothesis.");
}

else if (message.includes('what is a chi square test')) {
  speak("A chi-square test is a statistical test used to determine whether there is a significant association between categorical variables. It compares the observed frequencies in a contingency table to the frequencies expected under the null hypothesis of independence.");
  window.alert("A chi-square test is a statistical test used to determine whether there is a significant association between categorical variables. It compares the observed frequencies in a contingency table to the frequencies expected under the null hypothesis of independence.");
}

else if (message.includes('what is an atom')) {
  speak("An atom is the smallest unit of matter that retains the properties of an element. It consists of a nucleus, containing protons and neutrons, surrounded by electrons.");
  window.alert("An atom is the smallest unit of matter that retains the properties of an element. It consists of a nucleus, containing protons and neutrons, surrounded by electrons.");
}

else if (message.includes('what is a chemical bond')) {
  speak("A chemical bond is a force that holds atoms together in a molecule. There are several types of chemical bonds, including covalent bonds, ionic bonds, and metallic bonds.");
  window.alert("A chemical bond is a force that holds atoms together in a molecule. There are several types of chemical bonds, including covalent bonds, ionic bonds, and metallic bonds.");
}

else if (message.includes('what is a covalent bond')) {
  speak("A covalent bond is a type of chemical bond formed by the sharing of electron pairs between atoms. It is typically found between non-metal atoms and results in the formation of molecules.");
  window.alert("A covalent bond is a type of chemical bond formed by the sharing of electron pairs between atoms. It is typically found between non-metal atoms and results in the formation of molecules.");
}

else if (message.includes('what is an ionic bond')) {
  speak("An ionic bond is a type of chemical bond formed by the electrostatic attraction between positively and negatively charged ions. It typically occurs between a metal and a non-metal atom.");
  window.alert("An ionic bond is a type of chemical bond formed by the electrostatic attraction between positively and negatively charged ions. It typically occurs between a metal and a non-metal atom.");
}

else if (message.includes('what is a molecule')) {
  speak("A molecule is a group of atoms held together by chemical bonds. It is the smallest unit of a chemical compound that retains the chemical properties of that compound.");
  window.alert("A molecule is a group of atoms held together by chemical bonds. It is the smallest unit of a chemical compound that retains the chemical properties of that compound.");
}

else if (message.includes('what is a chemical reaction')) {
  speak("A chemical reaction is a process that leads to the transformation of one set of chemical substances to another. It involves the breaking of chemical bonds in reactants and the formation of new bonds to produce products.");
  window.alert("A chemical reaction is a process that leads to the transformation of one set of chemical substances to another. It involves the breaking of chemical bonds in reactants and the formation of new bonds to produce products.");
}

else if (message.includes('what is a periodic table')) {
  speak("The periodic table is a tabular arrangement of the chemical elements, organized by their atomic number, electron configuration, and recurring chemical properties. It is divided into groups (columns) and periods (rows).");
  window.alert("The periodic table is a tabular arrangement of the chemical elements, organized by their atomic number, electron configuration, and recurring chemical properties. It is divided into groups (columns) and periods (rows).");
}

else if (message.includes('what is an element')) {
  speak("An element is a substance composed of atoms that all have the same number of protons in their atomic nuclei. Elements are the simplest form of matter and cannot be broken down into simpler substances by chemical means.");
  window.alert("An element is a substance composed of atoms that all have the same number of protons in their atomic nuclei. Elements are the simplest form of matter and cannot be broken down into simpler substances by chemical means.");
}

else if (message.includes('what is a compound')) {
  speak("A compound is a substance composed of two or more different types of atoms chemically bonded together. Compounds can be broken down into simpler substances by chemical means.");
  window.alert("A compound is a substance composed of two or more different types of atoms chemically bonded together. Compounds can be broken down into simpler substances by chemical means.");
}

else if (message.includes('what is the pH scale')) {
  speak("The pH scale is a scale used to specify the acidity or basicity of an aqueous solution. It ranges from 0 to 14, with 7 being neutral, values below 7 indicating acidity, and values above 7 indicating alkalinity.");
  window.alert("The pH scale is a scale used to specify the acidity or basicity of an aqueous solution. It ranges from 0 to 14, with 7 being neutral, values below 7 indicating acidity, and values above 7 indicating alkalinity.");
}

else if (message.includes('what is a chemical formula')) {
  speak("A chemical formula is a symbolic representation of the composition of a chemical compound, indicating the types of atoms present and their relative proportions. For example, H₂O represents a water molecule, consisting of two hydrogen atoms and one oxygen atom.");
  window.alert("A chemical formula is a symbolic representation of the composition of a chemical compound, indicating the types of atoms present and their relative proportions. For example, H₂O represents a water molecule, consisting of two hydrogen atoms and one oxygen atom.");
}

else if (message.includes('what is a chemical reaction')) {
  speak("A chemical reaction is a process that leads to the transformation of one set of chemical substances to another. It involves the breaking of chemical bonds in reactants and the formation of new bonds to produce products.");
  window.alert("A chemical reaction is a process that leads to the transformation of one set of chemical substances to another. It involves the breaking of chemical bonds in reactants and the formation of new bonds to produce products.");
}

else if (message.includes('what is a catalyst')) {
  speak("A catalyst is a substance that increases the rate of a chemical reaction without being consumed in the process. It works by providing an alternative reaction pathway with lower activation energy.");
  window.alert("A catalyst is a substance that increases the rate of a chemical reaction without being consumed in the process. It works by providing an alternative reaction pathway with lower activation energy.");
}

else if (message.includes('what is an acid')) {
  speak("An acid is a chemical substance that donates a proton (hydrogen ion) to another substance, known as a base. Acids typically have a sour taste and turn blue litmus paper red.");
  window.alert("An acid is a chemical substance that donates a proton (hydrogen ion) to another substance, known as a base. Acids typically have a sour taste and turn blue litmus paper red.");
}

else if (message.includes('what is a base')) {
  speak("A base is a chemical substance that accepts a proton (hydrogen ion) from another substance, known as an acid. Bases typically have a bitter taste and feel slippery.");
  window.alert("A base is a chemical substance that accepts a proton (hydrogen ion) from another substance, known as an acid. Bases typically have a bitter taste and feel slippery.");
}

else if (message.includes('what is an alkali')) {
  speak("An alkali is a soluble base that releases hydroxide ions (OH⁻) in aqueous solution. Alkalis are typically metal hydroxides, such as sodium hydroxide (NaOH) and potassium hydroxide (KOH).");
  window.alert("An alkali is a soluble base that releases hydroxide ions (OH⁻) in aqueous solution. Alkalis are typically metal hydroxides, such as sodium hydroxide (NaOH) and potassium hydroxide (KOH).");
}

else if (message.includes('what is a salt')) {
  speak("In chemistry, a salt is an ionic compound that results from the neutralization reaction between an acid and a base. Salts are composed of positively charged ions (cations) and negatively charged ions (anions).");
  window.alert("In chemistry, a salt is an ionic compound that results from the neutralization reaction between an acid and a base. Salts are composed of positively charged ions (cations) and negatively charged ions (anions).");
}

else if (message.includes('what is a chemical bond')) {
  speak("A chemical bond is a force that holds atoms together in a molecule. There are several types of chemical bonds, including covalent bonds, ionic bonds, and metallic bonds.");
  window.alert("A chemical bond is a force that holds atoms together in a molecule. There are several types of chemical bonds, including covalent bonds, ionic bonds, and metallic bonds.");
}

else if (message.includes('what is an electron')) {
  speak("An electron is a subatomic particle with a negative electrical charge that orbits the nucleus of an atom. Electrons are involved in chemical bonding and determine the chemical properties of atoms.");
  window.alert("An electron is a subatomic particle with a negative electrical charge that orbits the nucleus of an atom. Electrons are involved in chemical bonding and determine the chemical properties of atoms.");
}

else if (message.includes('what is a polymer')) {
  speak("A polymer is a large molecule composed of repeating structural units, or monomers, linked together by covalent bonds. Polymers have a wide range of properties and are used in materials such as plastics, rubber, and fibers.");
  window.alert("A polymer is a large molecule composed of repeating structural units, or monomers, linked together by covalent bonds. Polymers have a wide range of properties and are used in materials such as plastics, rubber, and fibers.");
}

else if (message.includes('what is a covalent bond')) {
  speak("A covalent bond is a type of chemical bond formed by the sharing of electron pairs between atoms. It is typically found between non-metal atoms and results in the formation of molecules.");
  window.alert("A covalent bond is a type of chemical bond formed by the sharing of electron pairs between atoms. It is typically found between non-metal atoms and results in the formation of molecules.");
}

else if (message.includes('what is an ionic bond')) {
  speak("An ionic bond is a type of chemical bond formed by the electrostatic attraction between positively and negatively charged ions. It typically occurs between a metal and a non-metal atom.");
  window.alert("An ionic bond is a type of chemical bond formed by the electrostatic attraction between positively and negatively charged ions. It typically occurs between a metal and a non-metal atom.");
}

else if (message.includes('what is a metallic bond')) {
  speak("A metallic bond is a type of chemical bond that occurs between metal atoms, where valence electrons are shared among a sea of delocalized electrons. Metallic bonds are responsible for the unique properties of metals, such as conductivity and malleability.");
  window.alert("A metallic bond is a type of chemical bond that occurs between metal atoms, where valence electrons are shared among a sea of delocalized electrons. Metallic bonds are responsible for the unique properties of metals, such as conductivity and malleability.");
}

else if (message.includes('what is a chemical equation')) {
  speak("A chemical equation is a symbolic representation of a chemical reaction, showing the reactants on the left side of the equation and the products on the right side. It includes chemical formulas and coefficients to balance the equation.");
  window.alert("A chemical equation is a symbolic representation of a chemical reaction, showing the reactants on the left side of the equation and the products on the right side. It includes chemical formulas and coefficients to balance the equation.");
}

else if (message.includes('what is a stoichiometry')) {
  speak("Stoichiometry is the calculation of reactants and products in chemical reactions based on the law of conservation of mass. It involves determining the relative quantities of substances involved and their relationships in a balanced chemical equation.");
  window.alert("Stoichiometry is the calculation of reactants and products in chemical reactions based on the law of conservation of mass. It involves determining the relative quantities of substances involved and their relationships in a balanced chemical equation.");
}

else if (message.includes('what is data redundancy in dbms')) {
  speak("Data redundancy in DBMS refers to the repetition of data within a database, often resulting from poor database design or denormalization. Redundancy can lead to increased storage space, decreased performance, and data inconsistency.");
  window.alert("Data redundancy in DBMS refers to the repetition of data within a database, often resulting from poor database design or denormalization. Redundancy can lead to increased storage space, decreased performance, and data inconsistency.");
}

else if (message.includes('what is a database schema')) {
  speak("A database schema is a logical blueprint that defines the structure, organization, and relationships of data stored in a database. It includes descriptions of tables, columns, keys, constraints, and relationships.");
  window.alert("A database schema is a logical blueprint that defines the structure, organization, and relationships of data stored in a database. It includes descriptions of tables, columns, keys, constraints, and relationships.");
}

else if (message.includes('what is data normalization in dbms')) {
  speak("Data normalization in DBMS is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves breaking down large tables into smaller, related tables and defining relationships between them to eliminate duplicate data.");
  window.alert("Data normalization in DBMS is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves breaking down large tables into smaller, related tables and defining relationships between them to eliminate duplicate data.");
}

else if (message.includes('what is a stored procedure')) {
  speak("A stored procedure is a precompiled set of SQL statements that performs a specific task or operation in a database management system. Stored procedures can accept parameters, execute queries, and return results, providing a way to encapsulate and reuse database logic.");
  window.alert("A stored procedure is a precompiled set of SQL statements that performs a specific task or operation in a database management system. Stored procedures can accept parameters, execute queries, and return results, providing a way to encapsulate and reuse database logic.");
}

else if (message.includes('what is a trigger')) {
  speak("A trigger is a special type of stored procedure that automatically executes in response to specified events or conditions occurring in a database. Triggers can be used to enforce data integrity, perform logging, or automate tasks.");
  window.alert("A trigger is a special type of stored procedure that automatically executes in response to specified events or conditions occurring in a database. Triggers can be used to enforce data integrity, perform logging, or automate tasks.");
}

else if (message.includes('what is data warehousing')) {
  speak("Data warehousing is the process of collecting, storing, and managing large volumes of structured and unstructured data from various sources for analysis and reporting purposes. It involves extracting, transforming, and loading data into a central repository, known as a data warehouse, where it can be queried and analyzed.");
  window.alert("Data warehousing is the process of collecting, storing, and managing large volumes of structured and unstructured data from various sources for analysis and reporting purposes. It involves extracting, transforming, and loading data into a central repository, known as a data warehouse, where it can be queried and analyzed.");
}

else if (message.includes('what is normalization')) {
  speak("Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves breaking down large tables into smaller, related tables and defining relationships between them.");
  window.alert("Normalization is the process of organizing data in a database to reduce redundancy and improve data integrity. It involves breaking down large tables into smaller, related tables and defining relationships between them.");
}

else if (message.includes('what is a primary key')) {
  speak("A primary key is a unique identifier for each record in a database table. It ensures that each record is uniquely identifiable and provides a reference point for establishing relationships between tables.");
  window.alert("A primary key is a unique identifier for each record in a database table. It ensures that each record is uniquely identifiable and provides a reference point for establishing relationships between tables.");
}

else if (message.includes('what is a foreign key')) {
  speak("A foreign key is a column or set of columns in a database table that refers to the primary key of another table. It establishes a link between the two tables, enforcing referential integrity and enabling the creation of relationships.");
  window.alert("A foreign key is a column or set of columns in a database table that refers to the primary key of another table. It establishes a link between the two tables, enforcing referential integrity and enabling the creation of relationships.");
}

else if (message.includes('what is a relational database')) {
  speak("A relational database is a type of database that organizes data into tables consisting of rows and columns. It establishes relationships between tables using keys, enabling efficient querying and manipulation of data.");
  window.alert("A relational database is a type of database that organizes data into tables consisting of rows and columns. It establishes relationships between tables using keys, enabling efficient querying and manipulation of data.");
}

else if (message.includes('what is a table')) {
  speak("A table is a basic unit of organization in a relational database, consisting of rows and columns. Each row represents a record or tuple, while each column represents a field or attribute.");
  window.alert("A table is a basic unit of organization in a relational database, consisting of rows and columns. Each row represents a record or tuple, while each column represents a field or attribute.");
}

else if (message.includes('what is html')) {
  speak("HTML (Hypertext Markup Language) is the standard markup language for creating web pages and web applications. It defines the structure and layout of content on a web page using a system of tags and attributes.");
  window.alert("HTML (Hypertext Markup Language) is the standard markup language for creating web pages and web applications. It defines the structure and layout of content on a web page using a system of tags and attributes.");
}

else if (message.includes('what is a tag in html')) {
  speak("In HTML, a tag is a markup element used to define the structure and appearance of content on a web page. Tags are enclosed in angle brackets (<>) and typically come in pairs: an opening tag and a closing tag, with content nested between them.");
  window.alert("In HTML, a tag is a markup element used to define the structure and appearance of content on a web page. Tags are enclosed in angle brackets (<>) and typically come in pairs: an opening tag and a closing tag, with content nested between them.");
}

else if (message.includes('what is an attribute in html')) {
  speak("In HTML, an attribute is a modifier applied to HTML elements to specify additional information or behavior. Attributes provide metadata about an element and are defined within the opening tag of the element, typically as name-value pairs.");
  window.alert("In HTML, an attribute is a modifier applied to HTML elements to specify additional information or behavior. Attributes provide metadata about an element and are defined within the opening tag of the element, typically as name-value pairs.");
}

else if (message.includes('what is a hyperlink in html')) {
  speak("A hyperlink in HTML is an element that allows users to navigate between web pages by clicking on it. Hyperlinks are created using the <a> tag and can point to other web pages, files, email addresses, or specific locations within a web page.");
  window.alert("A hyperlink in HTML is an element that allows users to navigate between web pages by clicking on it. Hyperlinks are created using the <a> tag and can point to other web pages, files, email addresses, or specific locations within a web page.");
}

else if (message.includes('what is a div tag in html')) {
  speak("In HTML, the <div> tag is a block-level element used to create a division or section within a web page. It is often used as a container to group and style other HTML elements, allowing for easier layout and styling.");
  window.alert("In HTML, the <div> tag is a block-level element used to create a division or section within a web page. It is often used as a container to group and style other HTML elements, allowing for easier layout and styling.");
}

else if (message.includes('what is a span tag in html')) {
  speak("In HTML, the <span> tag is an inline element used to apply styling or markup to a specific section of text within a web page. It is typically used to target small sections of text or inline elements for styling purposes.");
  window.alert("In HTML, the <span> tag is an inline element used to apply styling or markup to a specific section of text within a web page. It is typically used to target small sections of text or inline elements for styling purposes.");
}

else if (message.includes('what is an html attribute')) {
  speak("An HTML attribute is a modifier applied to HTML elements to specify additional information or behavior. Attributes provide metadata about an element and are defined within the opening tag of the element, typically as name-value pairs.");
  window.alert("An HTML attribute is a modifier applied to HTML elements to specify additional information or behavior. Attributes provide metadata about an element and are defined within the opening tag of the element, typically as name-value pairs.");
}

else if (message.includes('what is a button tag in html')) {
  speak("The <button> tag in HTML is used to create clickable buttons on a web page. It can be used for form submission or triggering actions such as running JavaScript functions.");
  window.alert("The <button> tag in HTML is used to create clickable buttons on a web page. It can be used for form submission or triggering actions such as running JavaScript functions.");
}

else if (message.includes('what is the purpose of the html form tag')) {
  speak("The <form> tag in HTML is used to create forms for user input. It defines the structure and behavior of the form, allowing users to submit data to a server or process it through client-side scripts.");
  window.alert("The <form> tag in HTML is used to create forms for user input. It defines the structure and behavior of the form, allowing users to submit data to a server or process it through client-side scripts.");
}

else if (message.includes('what is data warehousing')) {
  speak("Data warehousing is the process of collecting, storing, and managing large volumes of structured and unstructured data from various sources for analysis and reporting purposes. It involves extracting, transforming, and loading data into a central repository, known as a data warehouse, where it can be queried and analyzed.");
  window.alert("Data warehousing is the process of collecting, storing, and managing large volumes of structured and unstructured data from various sources for analysis and reporting purposes. It involves extracting, transforming, and loading data into a central repository, known as a data warehouse, where it can be queried and analyzed.");
}

else if (message.includes('what is data mining')) {
  speak("Data mining is the process of discovering patterns, trends, and insights from large datasets using statistical and machine learning techniques. It involves extracting useful information from data to support decision-making, prediction, and optimization.");
  window.alert("Data mining is the process of discovering patterns, trends, and insights from large datasets using statistical and machine learning techniques. It involves extracting useful information from data to support decision-making, prediction, and optimization.");
}

else if (message.includes('what is acid properties in dbms')) {
  speak("ACID (Atomicity, Consistency, Isolation, Durability) properties are a set of principles that ensure reliable transaction processing in a database management system. Atomicity ensures that transactions are either fully completed or fully aborted, Consistency ensures that the database remains in a valid state before and after transactions, Isolation ensures that transactions are executed independently of each other, and Durability ensures that committed transactions persist even in the event of system failure.");
  window.alert("ACID (Atomicity, Consistency, Isolation, Durability) properties are a set of principles that ensure reliable transaction processing in a database management system. Atomicity ensures that transactions are either fully completed or fully aborted, Consistency ensures that the database remains in a valid state before and after transactions, Isolation ensures that transactions are executed independently of each other, and Durability ensures that committed transactions persist even in the event of system failure.");
}

else if (message.includes('what is a transaction in dbms')) {
  speak("A transaction in DBMS is a logical unit of work that consists of one or more database operations, such as reads and writes. Transactions ensure data integrity and consistency by guaranteeing that all operations within a transaction are executed atomically, either all succeed or none succeed.");
  window.alert("A transaction in DBMS is a logical unit of work that consists of one or more database operations, such as reads and writes. Transactions ensure data integrity and consistency by guaranteeing that all operations within a transaction are executed atomically, either all succeed or none succeed.");
}

else if (message.includes('what is data integrity in dbms')) {
  speak("Data integrity in DBMS refers to the accuracy, consistency, and reliability of data stored in a database. It ensures that data remains valid and correct throughout its lifecycle, preventing errors, inconsistencies, and unauthorized modifications.");
  window.alert("Data integrity in DBMS refers to the accuracy, consistency, and reliability of data stored in a database. It ensures that data remains valid and correct throughout its lifecycle, preventing errors, inconsistencies, and unauthorized modifications.");
}

else if (message.includes('what is a mole')) {
  speak("A mole is a unit of measurement used in chemistry to express amounts of substances. One mole is defined as the amount of a substance that contains exactly 6.022 x 10^23 particles, which is known as Avogadro's number.");
  window.alert("A mole is a unit of measurement used in chemistry to express amounts of substances. One mole is defined as the amount of a substance that contains exactly 6.022 x 10^23 particles, which is known as Avogadro's number.");
}

else if (message.includes('what is Avogadro\'s number')) {
  speak("Avogadro's number, also known as Avogadro's constant, is the number of atoms, ions, or molecules in one mole of a substance. It is approximately equal to 6.022 x 10^23 entities per mole.");
  window.alert("Avogadro's number, also known as Avogadro's constant, is the number of atoms, ions, or molecules in one mole of a substance. It is approximately equal to 6.022 x 10^23 entities per mole.");
}

else if (message.includes('what is a database')) {
  speak("A database is a structured collection of data organized for efficient storage, retrieval, and manipulation. It typically consists of tables, each containing rows of data organized into columns.");
  window.alert("A database is a structured collection of data organized for efficient storage, retrieval, and manipulation. It typically consists of tables, each containing rows of data organized into columns.");
}

else if (message.includes('what is dbms')) {
  speak("A Database Management System (DBMS) is software that manages databases, providing functionalities for creating, updating, querying, and administering data. It acts as an interface between users and the database, ensuring data integrity and security.");
  window.alert("A Database Management System (DBMS) is software that manages databases, providing functionalities for creating, updating, querying, and administering data. It acts as an interface between users and the database, ensuring data integrity and security.");
}

else if (message.includes('what is sql')) {
  speak("SQL (Structured Query Language) is a domain-specific language used to manage and manipulate relational databases. It provides commands for querying data, modifying data, defining data structures, and controlling access to data.");
  window.alert("SQL (Structured Query Language) is a domain-specific language used to manage and manipulate relational databases. It provides commands for querying data, modifying data, defining data structures, and controlling access to data.");
}

else if (message.includes('what is a relational database')) {
  speak("A relational database is a type of database that organizes data into tables consisting of rows and columns. It establishes relationships between tables using keys, enabling efficient querying and manipulation of data.");
  window.alert("A relational database is a type of database that organizes data into tables consisting of rows and columns. It establishes relationships between tables using keys, enabling efficient querying and manipulation of data.");
}

else if (message.includes('what is a chemical compound')) {
  speak("A chemical compound is a substance composed of two or more different types of atoms chemically bonded together. Compounds can be represented by chemical formulas and have properties distinct from their constituent elements.");
  window.alert("A chemical compound is a substance composed of two or more different types of atoms chemically bonded together. Compounds can be represented by chemical formulas and have properties distinct from their constituent elements.");
}

else if (message.includes('what is an acid-base reaction')) {
  speak("An acid-base reaction, also known as a neutralization reaction, occurs when an acid reacts with a base to form water and a salt. It involves the transfer of protons (H⁺ ions) from the acid to the base.");
  window.alert("An acid-base reaction, also known as a neutralization reaction, occurs when an acid reacts with a base to form water and a salt. It involves the transfer of protons (H⁺ ions) from the acid to the base.");
}

else if (message.includes('what is a redox reaction')) {
  speak("A redox reaction, short for reduction-oxidation reaction, is a type of chemical reaction that involves the transfer of electrons between reactants. It includes both oxidation (loss of electrons) and reduction (gain of electrons) processes.");
  window.alert("A redox reaction, short for reduction-oxidation reaction, is a type of chemical reaction that involves the transfer of electrons between reactants. It includes both oxidation (loss of electrons) and reduction (gain of electrons) processes.");
}

else if (message.includes('what is a combustion reaction')) {
  speak("A combustion reaction is a type of chemical reaction in which a fuel reacts with an oxidizing agent, typically oxygen, to produce heat, light, and usually carbon dioxide and water as products. Combustion reactions are exothermic.");
  window.alert("A combustion reaction is a type of chemical reaction in which a fuel reacts with an oxidizing agent, typically oxygen, to produce heat, light, and usually carbon dioxide and water as products. Combustion reactions are exothermic.");
}

else if (message.includes('what is a chemical equilibrium')) {
  speak("Chemical equilibrium is a state in which the concentrations of reactants and products in a chemical reaction are constant over time. It occurs when the forward and reverse reaction rates are equal.");
  window.alert("Chemical equilibrium is a state in which the concentrations of reactants and products in a chemical reaction are constant over time. It occurs when the forward and reverse reaction rates are equal.");
}

else if (message.includes('what is a proton')) {
  speak("A proton is a subatomic particle with a positive electrical charge that is found in the nucleus of an atom. Protons determine the atomic number of an element and are involved in chemical bonding.");
  window.alert("A proton is a subatomic particle with a positive electrical charge that is found in the nucleus of an atom. Protons determine the atomic number of an element and are involved in chemical bonding.");
}

else if (message.includes('what is a neutron')) {
  speak("A neutron is a subatomic particle with no electrical charge that is found in the nucleus of an atom. Neutrons contribute to the mass of an atom and stabilize the nucleus.");
  window.alert("A neutron is a subatomic particle with no electrical charge that is found in the nucleus of an atom. Neutrons contribute to the mass of an atom and stabilize the nucleus.");
}

else if (message.includes('what is a valence electron')) {
  speak("Valence electrons are the electrons located in the outermost shell of an atom. They play a key role in chemical bonding and determine the chemical reactivity of an element.");
  window.alert("Valence electrons are the electrons located in the outermost shell of an atom. They play a key role in chemical bonding and determine the chemical reactivity of an element.");
}

else if (message.includes('what is a transition metal')) {
  speak("A transition metal is a group of chemical elements that have partially filled d or f electron orbitals. Transition metals are often characterized by their variable oxidation states, colorful compounds, and catalytic properties.");
  window.alert("A transition metal is a group of chemical elements that have partially filled d or f electron orbitals. Transition metals are often characterized by their variable oxidation states, colorful compounds, and catalytic properties.");
}

else if (message.includes('what is a radioactive element')) {
  speak("A radioactive element is a chemical element that undergoes radioactive decay, emitting radiation in the form of alpha particles, beta particles, or gamma rays. Examples of radioactive elements include uranium, thorium, and radium.");
  window.alert("A radioactive element is a chemical element that undergoes radioactive decay, emitting radiation in the form of alpha particles, beta particles, or gamma rays. Examples of radioactive elements include uranium, thorium, and radium.");
}

else if (message.includes('what is an isotope')) {
  speak("An isotope is a variant of a chemical element that has the same number of protons but a different number of neutrons in its nucleus. Isotopes of an element have the same atomic number but different mass numbers.");
  window.alert("An isotope is a variant of a chemical element that has the same number of protons but a different number of neutrons in its nucleus. Isotopes of an element have the same atomic number but different mass numbers.");
}

else if (message.includes('what is oxidation')) {
  speak("Oxidation is a chemical reaction in which a substance loses electrons and increases in oxidation state. It often involves the addition of oxygen or the loss of hydrogen.");
  window.alert("Oxidation is a chemical reaction in which a substance loses electrons and increases in oxidation state. It often involves the addition of oxygen or the loss of hydrogen.");
}

else if (message.includes('what is reduction')) {
  speak("Reduction is a chemical reaction in which a substance gains electrons and decreases in oxidation state. It often involves the loss of oxygen or the gain of hydrogen.");
  window.alert("Reduction is a chemical reaction in which a substance gains electrons and decreases in oxidation state. It often involves the loss of oxygen or the gain of hydrogen.");
}

else if (message.includes('what is a chemical equilibrium')) {
  speak("Chemical equilibrium is a state in which the concentrations of reactants and products in a chemical reaction are constant over time. It occurs when the forward and reverse reaction rates are equal.");
  window.alert("Chemical equilibrium is a state in which the concentrations of reactants and products in a chemical reaction are constant over time. It occurs when the forward and reverse reaction rates are equal.");
}

else if (message.includes('what is a t test')) {
  speak("A t-test is a statistical test used to compare the means of two groups to determine if they are significantly different from each other. It is commonly used in hypothesis testing to assess the means of small sample sizes.");
  window.alert("A t-test is a statistical test used to compare the means of two groups to determine if they are significantly different from each other. It is commonly used in hypothesis testing to assess the means of small sample sizes.");
}

else if (message.includes('what is an eigenvalue')) {
  speak("An eigenvalue is a scalar associated with a given linear transformation of a vector space, such that there exists a non-zero vector (eigenvector) for which the transformation equals the scalar multiplied by the eigenvector. Mathematically, for a matrix A, if Av = λv, then λ is an eigenvalue.");
  window.alert("An eigenvalue is a scalar associated with a given linear transformation of a vector space, such that there exists a non-zero vector (eigenvector) for which the transformation equals the scalar multiplied by the eigenvector. Mathematically, for a matrix A, if Av = λv, then λ is an eigenvalue.");
}

else if (message.includes('what is an eigenvector')) {
  speak("An eigenvector is a non-zero vector that, when a linear transformation is applied to it, changes only in scale, not in direction. For a matrix A, if Av = λv, then v is an eigenvector corresponding to the eigenvalue λ.");
  window.alert("An eigenvector is a non-zero vector that, when a linear transformation is applied to it, changes only in scale, not in direction. For a matrix A, if Av = λv, then v is an eigenvector corresponding to the eigenvalue λ.");
}

else if (message.includes('what is a Markov chain')) {
  speak("A Markov chain is a stochastic process that undergoes transitions from one state to another in a state space. It is characterized by the Markov property, which states that the probability of transitioning to any future state depends only on the current state and not on the sequence of events that preceded it.");
  window.alert("A Markov chain is a stochastic process that undergoes transitions from one state to another in a state space. It is characterized by the Markov property, which states that the probability of transitioning to any future state depends only on the current state and not on the sequence of events that preceded it.");
}

else if (message.includes('what is game theory')) {
  speak("Game theory is the study of strategic interactions among rational decision-makers. It involves analyzing how individuals or groups make decisions when their outcomes depend on the actions of others. Key concepts include Nash equilibrium, dominant strategies, and zero-sum games.");
  window.alert("Game theory is the study of strategic interactions among rational decision-makers. It involves analyzing how individuals or groups make decisions when their outcomes depend on the actions of others. Key concepts include Nash equilibrium, dominant strategies, and zero-sum games.");
}

else if (message.includes('what is a Fourier transform')) {
  speak("The Fourier transform is a mathematical transform that decomposes a function into its constituent frequencies, often used in signal processing. It converts a time-domain signal into a frequency-domain representation, revealing the amplitude and phase of each frequency component.");
  window.alert("The Fourier transform is a mathematical transform that decomposes a function into its constituent frequencies, often used in signal processing. It converts a time-domain signal into a frequency-domain representation, revealing the amplitude and phase of each frequency component.");
}

else if (message.includes('what is linear regression')) {
  speak("Linear regression is a statistical method for modeling the relationship between a dependent variable and one or more independent variables. It aims to fit a linear equation to the observed data, minimizing the sum of the squares of the differences between the observed and predicted values.");
  window.alert("Linear regression is a statistical method for modeling the relationship between a dependent variable and one or more independent variables. It aims to fit a linear equation to the observed data, minimizing the sum of the squares of the differences between the observed and predicted values.");
}

else if (message.includes('what is a polynomial equation')) {
  speak("A polynomial equation is an equation involving a polynomial, which is an expression consisting of variables and coefficients. The equation is set equal to zero, and its solutions are the values of the variable that satisfy the equation. An example is x^2 - 5x + 6 = 0.");
  window.alert("A polynomial equation is an equation involving a polynomial, which is an expression consisting of variables and coefficients. The equation is set equal to zero, and its solutions are the values of the variable that satisfy the equation. An example is x^2 - 5x + 6 = 0.");
}

else if (message.includes('what is a differential')) {
  speak("In mathematics, a differential represents a change in a function's value corresponding to a change in its input. It is a fundamental concept in calculus, used to approximate how a function changes as its input changes.");
  window.alert("In mathematics, a differential represents a change in a function's value corresponding to a change in its input. It is a fundamental concept in calculus, used to approximate how a function changes as its input changes.");
}

else if (message.includes('what is a partial derivative')) {
  speak("A partial derivative is a derivative taken of a multivariable function with respect to one variable, while keeping the other variables constant. It measures how the function changes as one variable changes, providing information about the function's slope in that specific direction.");
  window.alert("A partial derivative is a derivative taken of a multivariable function with respect to one variable, while keeping the other variables constant. It measures how the function changes as one variable changes, providing information about the function's slope in that specific direction.");
}

else if (message.includes('what is a geometric sequence')) {
  speak("A geometric sequence is a sequence of numbers where each term after the first is found by multiplying the previous term by a fixed, non-zero number called the common ratio. For example, the sequence 3, 6, 12, 24, 48 is a geometric sequence with a common ratio of 2.");
  window.alert("A geometric sequence is a sequence of numbers where each term after the first is found by multiplying the previous term by a fixed, non-zero number called the common ratio. For example, the sequence 3, 6, 12, 24, 48 is a geometric sequence with a common ratio of 2.");
}

else if (message.includes('what is a binomial theorem')) {
  speak("The Binomial Theorem describes the algebraic expansion of powers of a binomial. According to the theorem, it is possible to expand the power (x + y)^n into a sum involving terms of the form ax^by^c. The coefficients of the expansion are known as binomial coefficients.");
  window.alert("The Binomial Theorem describes the algebraic expansion of powers of a binomial. According to the theorem, it is possible to expand the power (x + y)^n into a sum involving terms of the form ax^by^c. The coefficients of the expansion are known as binomial coefficients.");
}
else if (message.includes('what is a phablet')) {
  speak("A phablet is a mobile device that combines features of a smartphone and a tablet. It typically has a larger screen size than traditional smartphones, usually between 5.5 and 7 inches diagonally. Phablets offer a larger display for multimedia consumption, web browsing, and productivity tasks, while still retaining phone functionality.");
  window.alert("A phablet is a mobile device that combines features of a smartphone and a tablet. It typically has a larger screen size than traditional smartphones, usually between 5.5 and 7 inches diagonally. Phablets offer a larger display for multimedia consumption, web browsing, and productivity tasks, while still retaining phone functionality.");
}

else if (message.includes('what is a dual SIM phone')) {
  speak("A dual SIM phone is a mobile device that can hold and operate with two SIM cards simultaneously. This allows users to have two separate phone numbers and accounts on a single device. Dual SIM phones are popular in regions where users frequently switch between different mobile networks or have separate personal and work numbers.");
  window.alert("A dual SIM phone is a mobile device that can hold and operate with two SIM cards simultaneously. This allows users to have two separate phone numbers and accounts on a single device. Dual SIM phones are popular in regions where users frequently switch between different mobile networks or have separate personal and work numbers.");
}

else if (message.includes('what is a laptop')) {
  speak("A laptop, also known as a notebook computer, is a portable personal computer designed for mobile use. It typically features a clamshell design with a hinged screen and keyboard. Laptops are versatile devices used for various tasks, including work, education, gaming, and entertainment.");
  window.alert("A laptop, also known as a notebook computer, is a portable personal computer designed for mobile use. It typically features a clamshell design with a hinged screen and keyboard. Laptops are versatile devices used for various tasks, including work, education, gaming, and entertainment.");
}

else if (message.includes('what is a gaming laptop')) {
  speak("A gaming laptop is a type of laptop designed specifically for playing video games. It typically features high-performance hardware components, such as powerful processors, dedicated graphics cards, high-refresh-rate displays, and ample RAM and storage. Gaming laptops are capable of running demanding games at smooth frame rates.");
  window.alert("A gaming laptop is a type of laptop designed specifically for playing video games. It typically features high-performance hardware components, such as powerful processors, dedicated graphics cards, high-refresh-rate displays, and ample RAM and storage. Gaming laptops are capable of running demanding games at smooth frame rates.");
}

else if (message.includes('what is an ultrabook')) {
  speak("An ultrabook is a type of lightweight and thin laptop computer that prioritizes portability and performance. Ultrabooks are typically powered by low-voltage processors, solid-state drives (SSDs) for storage, and feature long battery life. They often have premium build quality and sleek designs, making them popular among professionals and travelers.");
  window.alert("An ultrabook is a type of lightweight and thin laptop computer that prioritizes portability and performance. Ultrabooks are typically powered by low-voltage processors, solid-state drives (SSDs) for storage, and feature long battery life. They often have premium build quality and sleek designs, making them popular among professionals and travelers.");
}

else if (message.includes('what is a 2 in 1 laptop')) {
  speak("A 2-in-1 laptop, also known as a convertible or hybrid laptop, is a device that combines the functionality of a laptop and a tablet. It features a hinge or detachable keyboard that allows the screen to be rotated, flipped, or detached to switch between laptop and tablet modes. 2-in-1 laptops offer flexibility for different usage scenarios.");
  window.alert("A 2-in-1 laptop, also known as a convertible or hybrid laptop, is a device that combines the functionality of a laptop and a tablet. It features a hinge or detachable keyboard that allows the screen to be rotated, flipped, or detached to switch between laptop and tablet modes. 2-in-1 laptops offer flexibility for different usage scenarios.");
}

else if (message.includes('what is a business laptop')) {
  speak("A business laptop is a laptop computer designed specifically for professional use in business environments. It typically features robust security features, such as biometric authentication, encryption, and remote management capabilities. Business laptops also offer durability, reliability, and performance suitable for demanding workloads.");
  window.alert("A business laptop is a laptop computer designed specifically for professional use in business environments. It typically features robust security features, such as biometric authentication, encryption, and remote management capabilities. Business laptops also offer durability, reliability, and performance suitable for demanding workloads.");
}

else if (message.includes('what is a 5G phone')) {
  speak("A 5G phone is a mobile device that supports fifth-generation wireless technology for cellular networks. 5G networks offer faster download and upload speeds, lower latency, and increased capacity compared to previous generations (4G LTE, 3G, etc.). 5G phones are designed to take advantage of these advancements in mobile connectivity.");
  window.alert("A 5G phone is a mobile device that supports fifth-generation wireless technology for cellular networks. 5G networks offer faster download and upload speeds, lower latency, and increased capacity compared to previous generations (4G LTE, 3G, etc.). 5G phones are designed to take advantage of these advancements in mobile connectivity.");
}

else if (message.includes('what is a rugged phone')) {
  speak("A rugged phone is a mobile device designed to withstand harsh environmental conditions and rough handling. It typically features a durable construction with reinforced casing, water and dust resistance, and shock absorption properties. Rugged phones are commonly used in industries such as construction, manufacturing, and outdoor recreation.");
  window.alert("A rugged phone is a mobile device designed to withstand harsh environmental conditions and rough handling. It typically features a durable construction with reinforced casing, water and dust resistance, and shock absorption properties. Rugged phones are commonly used in industries such as construction, manufacturing, and outdoor recreation.");
}

else if (message.includes('what is a gaming phone')) {
  speak("A gaming phone is a mobile device optimized for gaming performance and experience. It often features high-end hardware specifications, such as powerful processors, high-refresh-rate displays, advanced cooling systems, and customizable gaming modes. Gaming phones may also include features like physical gaming buttons and enhanced audio capabilities.");
  window.alert("A gaming phone is a mobile device optimized for gaming performance and experience. It often features high-end hardware specifications, such as powerful processors, high-refresh-rate displays, advanced cooling systems, and customizable gaming modes. Gaming phones may also include features like physical gaming buttons and enhanced audio capabilities.");
}

else if (message.includes('what is the great barrier reef')) {
  speak("The Great Barrier Reef is the world's largest coral reef system, located in the Coral Sea off the coast of Queensland, Australia. It is composed of over 2,900 individual reefs and 900 islands stretching over 2,300 kilometers (1,400 miles). It is renowned for its biodiversity and is a UNESCO World Heritage Site.");
  window.alert("The Great Barrier Reef is the world's largest coral reef system, located in the Coral Sea off the coast of Queensland, Australia. It is composed of over 2,900 individual reefs and 900 islands stretching over 2,300 kilometers (1,400 miles). It is renowned for its biodiversity and is a UNESCO World Heritage Site.");
}

else if (message.includes('what is socialism')) {
  speak("Socialism is a political and economic theory advocating for the means of production, distribution, and exchange to be owned or regulated by the community as a whole. It emphasizes social and economic equality, with a focus on reducing income disparities and providing social welfare programs.");
  window.alert("Socialism is a political and economic theory advocating for the means of production, distribution, and exchange to be owned or regulated by the community as a whole. It emphasizes social and economic equality, with a focus on reducing income disparities and providing social welfare programs.");
}
else if (message.includes('what is a smartphone')) {
  speak("A smartphone is a mobile device that combines a phone with various features such as internet browsing, multimedia consumption, apps, and communication. It typically includes a touch screen, a camera, and access to a wide range of applications through app stores.");
  window.alert("A smartphone is a mobile device that combines a phone with various features such as internet browsing, multimedia consumption, apps, and communication. It typically includes a touch screen, a camera, and access to a wide range of applications through app stores.");
}

else if (message.includes('what is an operating system')) {
  speak("An operating system (OS) is system software that manages hardware and software resources on a computer or mobile device. It provides a user interface, manages files, runs applications, and controls peripheral devices. Examples include Windows, macOS, Linux, and Android.");
  window.alert("An operating system (OS) is system software that manages hardware and software resources on a computer or mobile device. It provides a user interface, manages files, runs applications, and controls peripheral devices. Examples include Windows, macOS, Linux, and Android.");
}

else if (message.includes('what is cloud computing')) {
  speak("Cloud computing is the delivery of computing services such as storage, processing, and software over the internet. Instead of owning physical servers, businesses and individuals can access resources remotely from cloud service providers, like Amazon Web Services (AWS) and Microsoft Azure.");
  window.alert("Cloud computing is the delivery of computing services such as storage, processing, and software over the internet. Instead of owning physical servers, businesses and individuals can access resources remotely from cloud service providers, like Amazon Web Services (AWS) and Microsoft Azure.");
}

else if (message.includes('what is artificial intelligence')) {
  speak("Artificial intelligence (AI) is a branch of computer science that deals with creating machines or software that can perform tasks that typically require human intelligence, such as decision-making, problem-solving, and language understanding. AI systems can learn and improve over time using algorithms and data.");
  window.alert("Artificial intelligence (AI) is a branch of computer science that deals with creating machines or software that can perform tasks that typically require human intelligence, such as decision-making, problem-solving, and language understanding. AI systems can learn and improve over time using algorithms and data.");
}

else if (message.includes('what is machine learning')) {
  speak("Machine learning is a subset of artificial intelligence that enables systems to automatically learn and improve from experience without being explicitly programmed. It involves algorithms that can identify patterns in data and make predictions or decisions based on those patterns.");
  window.alert("Machine learning is a subset of artificial intelligence that enables systems to automatically learn and improve from experience without being explicitly programmed. It involves algorithms that can identify patterns in data and make predictions or decisions based on those patterns.");
}

else if (message.includes('what is virtual reality')) {
  speak("Virtual reality (VR) is a simulated experience that can mimic or differ from the real world. It typically involves wearing a headset to immerse the user in a 3D virtual environment, often with the use of motion sensors and controllers for interaction. VR is commonly used in gaming, training, and simulation.");
  window.alert("Virtual reality (VR) is a simulated experience that can mimic or differ from the real world. It typically involves wearing a headset to immerse the user in a 3D virtual environment, often with the use of motion sensors and controllers for interaction. VR is commonly used in gaming, training, and simulation.");
}

else if (message.includes('what is augmented reality')) {
  speak("Augmented reality (AR) is a technology that overlays digital content, such as images, sounds, or information, on the real world in real time. AR is typically experienced through devices like smartphones, tablets, or AR glasses, and is used in various fields like gaming, education, and navigation.");
  window.alert("Augmented reality (AR) is a technology that overlays digital content, such as images, sounds, or information, on the real world in real time. AR is typically experienced through devices like smartphones, tablets, or AR glasses, and is used in various fields like gaming, education, and navigation.");
}

else if (message.includes('what is blockchain')) {
  speak("Blockchain is a decentralized digital ledger used to securely record transactions across a network of computers. Each 'block' contains a list of transactions and is linked to the previous block, forming a chain. Blockchain is widely known for its use in cryptocurrencies like Bitcoin, but it has many other applications.");
  window.alert("Blockchain is a decentralized digital ledger used to securely record transactions across a network of computers. Each 'block' contains a list of transactions and is linked to the previous block, forming a chain. Blockchain is widely known for its use in cryptocurrencies like Bitcoin, but it has many other applications.");
}

else if (message.includes('what is the internet of things')) {
  speak("The Internet of Things (IoT) refers to the network of physical devices, vehicles, appliances, and other objects embedded with sensors, software, and connectivity to exchange data. IoT enables these devices to collect and share information, making everyday objects smarter and more automated.");
  window.alert("The Internet of Things (IoT) refers to the network of physical devices, vehicles, appliances, and other objects embedded with sensors, software, and connectivity to exchange data. IoT enables these devices to collect and share information, making everyday objects smarter and more automated.");
}

else if (message.includes('what is quantum computing')) {
  speak("Quantum computing is a type of computing that leverages the principles of quantum mechanics, such as superposition and entanglement, to perform calculations. Quantum computers have the potential to solve certain problems much faster than classical computers, particularly in fields like cryptography and drug discovery.");
  window.alert("Quantum computing is a type of computing that leverages the principles of quantum mechanics, such as superposition and entanglement, to perform calculations. Quantum computers have the potential to solve certain problems much faster than classical computers, particularly in fields like cryptography and drug discovery.");
}
else if (message.includes('what is a smartphone')) {
  speak("A smartphone is a mobile device that combines a phone with various features such as internet browsing, multimedia consumption, apps, and communication. It typically includes a touch screen, a camera, and access to a wide range of applications through app stores.");
  window.alert("A smartphone is a mobile device that combines a phone with various features such as internet browsing, multimedia consumption, apps, and communication. It typically includes a touch screen, a camera, and access to a wide range of applications through app stores.");
}

else if (message.includes('what is an operating system')) {
  speak("An operating system (OS) is system software that manages hardware and software resources on a computer or mobile device. It provides a user interface, manages files, runs applications, and controls peripheral devices. Examples include Windows, macOS, Linux, and Android.");
  window.alert("An operating system (OS) is system software that manages hardware and software resources on a computer or mobile device. It provides a user interface, manages files, runs applications, and controls peripheral devices. Examples include Windows, macOS, Linux, and Android.");
}

else if (message.includes('what is cloud computing')) {
  speak("Cloud computing is the delivery of computing services such as storage, processing, and software over the internet. Instead of owning physical servers, businesses and individuals can access resources remotely from cloud service providers, like Amazon Web Services (AWS) and Microsoft Azure.");
  window.alert("Cloud computing is the delivery of computing services such as storage, processing, and software over the internet. Instead of owning physical servers, businesses and individuals can access resources remotely from cloud service providers, like Amazon Web Services (AWS) and Microsoft Azure.");
}

else if (message.includes('what is artificial intelligence')) {
  speak("Artificial intelligence (AI) is a branch of computer science that deals with creating machines or software that can perform tasks that typically require human intelligence, such as decision-making, problem-solving, and language understanding. AI systems can learn and improve over time using algorithms and data.");
  window.alert("Artificial intelligence (AI) is a branch of computer science that deals with creating machines or software that can perform tasks that typically require human intelligence, such as decision-making, problem-solving, and language understanding. AI systems can learn and improve over time using algorithms and data.");
}

else if (message.includes('what is machine learning')) {
  speak("Machine learning is a subset of artificial intelligence that enables systems to automatically learn and improve from experience without being explicitly programmed. It involves algorithms that can identify patterns in data and make predictions or decisions based on those patterns.");
  window.alert("Machine learning is a subset of artificial intelligence that enables systems to automatically learn and improve from experience without being explicitly programmed. It involves algorithms that can identify patterns in data and make predictions or decisions based on those patterns.");
}

else if (message.includes('what is virtual reality')) {
  speak("Virtual reality (VR) is a simulated experience that can mimic or differ from the real world. It typically involves wearing a headset to immerse the user in a 3D virtual environment, often with the use of motion sensors and controllers for interaction. VR is commonly used in gaming, training, and simulation.");
  window.alert("Virtual reality (VR) is a simulated experience that can mimic or differ from the real world. It typically involves wearing a headset to immerse the user in a 3D virtual environment, often with the use of motion sensors and controllers for interaction. VR is commonly used in gaming, training, and simulation.");
}

else if (message.includes('what is augmented reality')) {
  speak("Augmented reality (AR) is a technology that overlays digital content, such as images, sounds, or information, on the real world in real time. AR is typically experienced through devices like smartphones, tablets, or AR glasses, and is used in various fields like gaming, education, and navigation.");
  window.alert("Augmented reality (AR) is a technology that overlays digital content, such as images, sounds, or information, on the real world in real time. AR is typically experienced through devices like smartphones, tablets, or AR glasses, and is used in various fields like gaming, education, and navigation.");
}

else if (message.includes('what is blockchain')) {
  speak("Blockchain is a decentralized digital ledger used to securely record transactions across a network of computers. Each 'block' contains a list of transactions and is linked to the previous block, forming a chain. Blockchain is widely known for its use in cryptocurrencies like Bitcoin, but it has many other applications.");
  window.alert("Blockchain is a decentralized digital ledger used to securely record transactions across a network of computers. Each 'block' contains a list of transactions and is linked to the previous block, forming a chain. Blockchain is widely known for its use in cryptocurrencies like Bitcoin, but it has many other applications.");
}

else if (message.includes('what is the internet of things')) {
  speak("The Internet of Things (IoT) refers to the network of physical devices, vehicles, appliances, and other objects embedded with sensors, software, and connectivity to exchange data. IoT enables these devices to collect and share information, making everyday objects smarter and more automated.");
  window.alert("The Internet of Things (IoT) refers to the network of physical devices, vehicles, appliances, and other objects embedded with sensors, software, and connectivity to exchange data. IoT enables these devices to collect and share information, making everyday objects smarter and more automated.");
}

else if (message.includes('what is quantum computing')) {
  speak("Quantum computing is a type of computing that leverages the principles of quantum mechanics, such as superposition and entanglement, to perform calculations. Quantum computers have the potential to solve certain problems much faster than classical computers, particularly in fields like cryptography and drug discovery.");
  window.alert("Quantum computing is a type of computing that leverages the principles of quantum mechanics, such as superposition and entanglement, to perform calculations. Quantum computers have the potential to solve certain problems much faster than classical computers, particularly in fields like cryptography and drug discovery.");
}
else if (message.includes('what is the metaverse')) {
  speak("The metaverse is a collective virtual shared space, created by the convergence of virtually enhanced physical reality and physically persistent virtual reality. It is a digital universe where users can interact with each other and digital environments, often in the form of avatars, and is typically accessed using VR and AR technologies.");
  window.alert("The metaverse is a collective virtual shared space, created by the convergence of virtually enhanced physical reality and physically persistent virtual reality. It is a digital universe where users can interact with each other and digital environments, often in the form of avatars, and is typically accessed using VR and AR technologies.");
}

else if (message.includes('what is cryptocurrency')) {
  speak("Cryptocurrency is a type of digital or virtual currency that uses cryptography for security, making it difficult to counterfeit or double-spend. Cryptocurrencies are decentralized networks based on blockchain technology and are typically not controlled by any central authority. Bitcoin, Ethereum, and Ripple are some examples of cryptocurrencies.");
  window.alert("Cryptocurrency is a type of digital or virtual currency that uses cryptography for security, making it difficult to counterfeit or double-spend. Cryptocurrencies are decentralized networks based on blockchain technology and are typically not controlled by any central authority. Bitcoin, Ethereum, and Ripple are some examples of cryptocurrencies.");
}

else if (message.includes('what is 5G technology')) {
  speak("5G is the fifth generation of mobile network technology, offering faster data speeds, lower latency, and more reliable connectivity compared to previous generations. It enables innovations like smart cities, autonomous vehicles, and advanced mobile applications. 5G also supports a larger number of connected devices for the Internet of Things (IoT).");
  window.alert("5G is the fifth generation of mobile network technology, offering faster data speeds, lower latency, and more reliable connectivity compared to previous generations. It enables innovations like smart cities, autonomous vehicles, and advanced mobile applications. 5G also supports a larger number of connected devices for the Internet of Things (IoT).");
}

else if (message.includes('what is edge computing')) {
  speak("Edge computing is a distributed computing model where data is processed closer to where it is generated, rather than in a centralized cloud server. This reduces latency, enhances processing speed, and improves efficiency for applications like real-time data analysis, IoT devices, and autonomous systems.");
  window.alert("Edge computing is a distributed computing model where data is processed closer to where it is generated, rather than in a centralized cloud server. This reduces latency, enhances processing speed, and improves efficiency for applications like real-time data analysis, IoT devices, and autonomous systems.");
}

else if (message.includes('what is cybersecurity')) {
  speak("Cybersecurity refers to the practice of protecting computer systems, networks, and data from digital attacks, theft, or damage. It involves a combination of technologies, processes, and practices to defend against cyber threats such as hacking, viruses, and phishing scams.");
  window.alert("Cybersecurity refers to the practice of protecting computer systems, networks, and data from digital attacks, theft, or damage. It involves a combination of technologies, processes, and practices to defend against cyber threats such as hacking, viruses, and phishing scams.");
}

else if (message.includes('what is data science')) {
  speak("Data science is the field that combines statistics, mathematics, and computer science to extract insights and knowledge from structured and unstructured data. It involves processes such as data cleaning, analysis, visualization, and machine learning to help organizations make data-driven decisions.");
  window.alert("Data science is the field that combines statistics, mathematics, and computer science to extract insights and knowledge from structured and unstructured data. It involves processes such as data cleaning, analysis, visualization, and machine learning to help organizations make data-driven decisions.");
}

else if (message.includes('what is machine vision')) {
  speak("Machine vision is a field of computer science and artificial intelligence that enables machines to interpret and make decisions based on visual input from cameras or other sensors. It is used in industries like manufacturing for quality control, autonomous vehicles for navigation, and healthcare for medical imaging.");
  window.alert("Machine vision is a field of computer science and artificial intelligence that enables machines to interpret and make decisions based on visual input from cameras or other sensors. It is used in industries like manufacturing for quality control, autonomous vehicles for navigation, and healthcare for medical imaging.");
}

else if (message.includes('what is a smart home')) {
  speak("A smart home is a residence equipped with devices and systems that can be controlled remotely or automatically, typically via a smartphone or voice assistant. These devices can include smart thermostats, lights, locks, security cameras, and appliances, all of which can be monitored and managed for convenience, energy efficiency, and security.");
  window.alert("A smart home is a residence equipped with devices and systems that can be controlled remotely or automatically, typically via a smartphone or voice assistant. These devices can include smart thermostats, lights, locks, security cameras, and appliances, all of which can be monitored and managed for convenience, energy efficiency, and security.");
}

else if (message.includes('what is an API')) {
  speak("An API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other. It defines the methods and data formats for requesting and exchanging information, enabling developers to integrate external services or functionalities into their applications.");
  window.alert("An API (Application Programming Interface) is a set of rules and protocols that allows different software applications to communicate with each other. It defines the methods and data formats for requesting and exchanging information, enabling developers to integrate external services or functionalities into their applications.");
}

else if (message.includes('what is augmented reality')) {
  speak("Augmented reality (AR) is a technology that overlays digital information—such as images, sounds, or other data—onto the real world in real time. This enhances the user’s perception and interaction with their environment. AR is commonly used in gaming, navigation, and education.");
  window.alert("Augmented reality (AR) is a technology that overlays digital information—such as images, sounds, or other data—onto the real world in real time. This enhances the user’s perception and interaction with their environment. AR is commonly used in gaming, navigation, and education.");
}

else if (message.includes('what is a drone')) {
  speak("A drone is an unmanned aerial vehicle (UAV) that is operated remotely or autonomously. Drones are used for various applications such as aerial photography, delivery services, surveillance, and environmental monitoring, and they often feature cameras, sensors, and GPS systems.");
  window.alert("A drone is an unmanned aerial vehicle (UAV) that is operated remotely or autonomously. Drones are used for various applications such as aerial photography, delivery services, surveillance, and environmental monitoring, and they often feature cameras, sensors, and GPS systems.");
}

else if (message.includes('what was the battle of plassey')) {
  speak("The Battle of Plassey was a decisive victory of the British East India Company over the Nawab of Bengal and his French allies on June 23, 1757. This battle marked the beginning of British colonial rule in India. It established the company's dominance in Bengal and paved the way for British expansion in India.");
  window.alert("The Battle of Plassey was a decisive victory of the British East India Company over the Nawab of Bengal and his French allies on June 23, 1757. This battle marked the beginning of British colonial rule in India. It established the company's dominance in Bengal and paved the way for British expansion in India.");
}

else if (message.includes('who was rabindranath tagore')) {
  speak("Rabindranath Tagore was an Indian polymath—poet, writer, composer, philosopher, and painter. He reshaped Bengali literature and music and was the first non-European to win the Nobel Prize in Literature in 1913 for his collection of poems 'Gitanjali.' Tagore also composed India's national anthem, 'Jana Gana Mana.'");
  window.alert("Rabindranath Tagore was an Indian polymath—poet, writer, composer, philosopher, and painter. He reshaped Bengali literature and music and was the first non-European to win the Nobel Prize in Literature in 1913 for his collection of poems 'Gitanjali.' Tagore also composed India's national anthem, 'Jana Gana Mana.'");
}

else if (message.includes('what is dna')) {
  speak("DNA, or deoxyribonucleic acid, is a molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known living organisms and many viruses. It consists of two long strands that coil around each other to form a double helix structure. DNA is essential for life as we know it.");
  window.alert("DNA, or deoxyribonucleic acid, is a molecule that carries the genetic instructions for the development, functioning, growth, and reproduction of all known living organisms and many viruses. It consists of two long strands that coil around each other to form a double helix structure. DNA is essential for life as we know it.");
}

else if (message.includes('what is a smartphone')) {
  speak("A smartphone is a mobile phone that offers advanced features beyond traditional voice calling and text messaging. Smartphones typically include internet connectivity, touchscreen interfaces, cameras, and access to various applications (apps) for productivity, entertainment, and communication.");
  window.alert("A smartphone is a mobile phone that offers advanced features beyond traditional voice calling and text messaging. Smartphones typically include internet connectivity, touchscreen interfaces, cameras, and access to various applications (apps) for productivity, entertainment, and communication.");
}

else if (message.includes('what is a digital camera')) {
  speak("A digital camera is a device that captures and stores photographs and videos in digital format. Unlike traditional film cameras, digital cameras use electronic image sensors to capture images, which can be viewed, edited, and shared digitally. They come in various types, including point-and-shoot, mirrorless, and DSLR cameras.");
  window.alert("A digital camera is a device that captures and stores photographs and videos in digital format. Unlike traditional film cameras, digital cameras use electronic image sensors to capture images, which can be viewed, edited, and shared digitally. They come in various types, including point-and-shoot, mirrorless, and DSLR cameras.");
}

else if (message.includes('what is a smart TV')) {
  speak("A smart TV is a television set with integrated internet connectivity and interactive features. It allows users to stream online content from video-on-demand services, browse the web, access social media, and use various apps. Smart TVs often come with built-in voice control and screen mirroring capabilities.");
  window.alert("A smart TV is a television set with integrated internet connectivity and interactive features. It allows users to stream online content from video-on-demand services, browse the web, access social media, and use various apps. Smart TVs often come with built-in voice control and screen mirroring capabilities.");
}

else if (message.includes('what is a wireless router')) {
  speak("A wireless router is a networking device that connects multiple devices to a local area network (LAN) and provides wireless internet access. It acts as a central hub for data communication between devices within a home or office network. Wireless routers typically support Wi-Fi standards like 802.11ac or 802.11ax.");
  window.alert("A wireless router is a networking device that connects multiple devices to a local area network (LAN) and provides wireless internet access. It acts as a central hub for data communication between devices within a home or office network. Wireless routers typically support Wi-Fi standards like 802.11ac or 802.11ax.");
}

else if (message.includes('what is a digital voice assistant')) {
  speak("A digital voice assistant is an artificial intelligence-powered software agent that can perform tasks or services based on voice commands or text inputs. It can provide information, set reminders, control smart home devices, play music, and more. Popular digital voice assistants include Amazon's Alexa, Apple's Siri, Google Assistant, and Microsoft's Cortana.");
  window.alert("A digital voice assistant is an artificial intelligence-powered software agent that can perform tasks or services based on voice commands or text inputs. It can provide information, set reminders, control smart home devices, play music, and more. Popular digital voice assistants include Amazon's Alexa, Apple's Siri, Google Assistant, and Microsoft's Cortana.");
}

else if (message.includes('what is a e-reader')) {
  speak("An e-reader, short for electronic reader, is a portable device designed for reading digital books and other written materials. It features a high-resolution screen that mimics the appearance of printed paper and reduces eye strain. E-readers often support e-book formats like EPUB and PDF and offer features like adjustable font size and built-in dictionaries.");
  window.alert("An e-reader, short for electronic reader, is a portable device designed for reading digital books and other written materials. It features a high-resolution screen that mimics the appearance of printed paper and reduces eye strain. E-readers often support e-book formats like EPUB and PDF and offer features like adjustable font size and built-in dictionaries.");
}

else if (message.includes('what is a 3d printer')) {
  speak("A 3D printer is a device that creates three-dimensional objects by depositing successive layers of material, such as plastic, metal, or resin, based on a digital model or design. It is used in various industries for rapid prototyping, manufacturing customized products, and creating functional prototypes. 3D printers come in different types, including FDM, SLA, and SLS printers.");
  window.alert("A 3D printer is a device that creates three-dimensional objects by depositing successive layers of material, such as plastic, metal, or resin, based on a digital model or design. It is used in various industries for rapid prototyping, manufacturing customized products, and creating functional prototypes. 3D printers come in different types, including FDM, SLA, and SLS printers.");
}

else if (message.includes('what is a smart speaker')) {
  speak("A smart speaker is a wireless speaker with built-in voice control and virtual assistant capabilities. It can respond to voice commands, play music, provide information, control smart home devices, and perform various tasks. Popular smart speakers include Amazon Echo with Alexa, Google Home with Google Assistant, and Apple HomePod with Siri.");
  window.alert("A smart speaker is a wireless speaker with built-in voice control and virtual assistant capabilities. It can respond to voice commands, play music, provide information, control smart home devices, and perform various tasks. Popular smart speakers include Amazon Echo with Alexa, Google Home with Google Assistant, and Apple HomePod with Siri.");
}

else if (message.includes('what is a fitness tracker')) {
  speak("A fitness tracker, also known as an activity tracker or fitness band, is a wearable device that monitors and tracks fitness-related metrics such as steps taken, distance traveled, calories burned, and sleep patterns. It often includes features like heart rate monitoring, GPS tracking, and smartphone integration for data analysis.");
  window.alert("A fitness tracker, also known as an activity tracker or fitness band, is a wearable device that monitors and tracks fitness-related metrics such as steps taken, distance traveled, calories burned, and sleep patterns. It often includes features like heart rate monitoring, GPS tracking, and smartphone integration for data analysis.");
}

else if (message.includes('what is a drone')) {
  speak("A drone, also known as an unmanned aerial vehicle (UAV), is an aircraft operated without a human pilot onboard. Drones can be remotely controlled by a pilot or fly autonomously using pre-programmed flight paths. They are used for various purposes, including aerial photography, surveillance, delivery, and recreational flying.");
  window.alert("A drone, also known as an unmanned aerial vehicle (UAV), is an aircraft operated without a human pilot onboard. Drones can be remotely controlled by a pilot or fly autonomously using pre-programmed flight paths. They are used for various purposes, including aerial photography, surveillance, delivery, and recreational flying.");
}

else if (message.includes('what is a virtual reality headset')) {
  speak("A virtual reality (VR) headset is a wearable device that immerses the user in a computer-generated virtual environment. It typically consists of a head-mounted display (HMD) with a built-in screen and motion tracking sensors. VR headsets are used for gaming, simulations, training, and entertainment experiences.");
  window.alert("A virtual reality (VR) headset is a wearable device that immerses the user in a computer-generated virtual environment. It typically consists of a head-mounted display (HMD) with a built-in screen and motion tracking sensors. VR headsets are used for gaming, simulations, training, and entertainment experiences.");
}
else if (message.includes('what is the capital of india')) {
  speak("The capital of India is New Delhi. It serves as the seat of the Indian government and is one of the most important cities in the country.");
  window.alert("The capital of India is New Delhi. It serves as the seat of the Indian government and is one of the most important cities in the country.");
}

else if (message.includes('who was mahatma gandhi')) {
  speak("Mahatma Gandhi was an Indian freedom fighter and the leader of the Indian independence movement against British colonial rule. He is known for his philosophy of non-violence (Ahimsa) and civil disobedience. Gandhi played a pivotal role in India gaining independence in 1947.");
  window.alert("Mahatma Gandhi was an Indian freedom fighter and the leader of the Indian independence movement against British colonial rule. He is known for his philosophy of non-violence (Ahimsa) and civil disobedience. Gandhi played a pivotal role in India gaining independence in 1947.");
}

else if (message.includes('what is the taj mahal')) {
  speak("The Taj Mahal is a white marble mausoleum located in Agra, India. It was built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal. The Taj Mahal is a UNESCO World Heritage Site and one of the Seven Wonders of the World.");
  window.alert("The Taj Mahal is a white marble mausoleum located in Agra, India. It was built by Emperor Shah Jahan in memory of his wife Mumtaz Mahal. The Taj Mahal is a UNESCO World Heritage Site and one of the Seven Wonders of the World.");
}

else if (message.includes('what is the national currency of india')) {
  speak("The national currency of India is the Indian Rupee (INR). The symbol for the Indian Rupee is ₹.");
  window.alert("The national currency of India is the Indian Rupee (INR). The symbol for the Indian Rupee is ₹.");
}

else if (message.includes('who invented the telephone')) {
  speak("The telephone was invented by Alexander Graham Bell in 1876. He was awarded the first patent for the invention of the telephone.");
  window.alert("The telephone was invented by Alexander Graham Bell in 1876. He was awarded the first patent for the invention of the telephone.");
}

else if (message.includes('what is the speed of light')) {
  speak("The speed of light in a vacuum is approximately 299,792 kilometers per second (186,282 miles per second). This is the fastest speed at which information or matter can travel in the universe.");
  window.alert("The speed of light in a vacuum is approximately 299,792 kilometers per second (186,282 miles per second). This is the fastest speed at which information or matter can travel in the universe.");
}

else if (message.includes('what is gravity')) {
  speak("Gravity is a fundamental force of nature that attracts objects with mass toward one another. On Earth, gravity gives weight to physical objects and causes them to fall toward the ground when dropped.");
  window.alert("Gravity is a fundamental force of nature that attracts objects with mass toward one another. On Earth, gravity gives weight to physical objects and causes them to fall toward the ground when dropped.");
}

else if (message.includes('who was isaac newton')) {
  speak("Sir Isaac Newton was an English mathematician, physicist, and astronomer. He is widely recognized for formulating the laws of motion and universal gravitation, which laid the foundation for classical mechanics.");
  window.alert("Sir Isaac Newton was an English mathematician, physicist, and astronomer. He is widely recognized for formulating the laws of motion and universal gravitation, which laid the foundation for classical mechanics.");
}

else if (message.includes('what is artificial intelligence')) {
  speak("Artificial intelligence (AI) refers to the simulation of human intelligence in machines that are programmed to think and learn. AI systems can perform tasks like problem-solving, speech recognition, decision-making, and learning from experience.");
  window.alert("Artificial intelligence (AI) refers to the simulation of human intelligence in machines that are programmed to think and learn. AI systems can perform tasks like problem-solving, speech recognition, decision-making, and learning from experience.");
}

else if (message.includes('what is a blockchain')) {
  speak("A blockchain is a decentralized, distributed ledger technology that records transactions across multiple computers in a way that ensures the security and transparency of the data. It is most commonly associated with cryptocurrencies like Bitcoin.");
  window.alert("A blockchain is a decentralized, distributed ledger technology that records transactions across multiple computers in a way that ensures the security and transparency of the data. It is most commonly associated with cryptocurrencies like Bitcoin.");
}

else if (message.includes('what is the internet of things')) {
  speak("The Internet of Things (IoT) refers to the network of physical objects, devices, and appliances that are connected to the internet and can communicate with each other. IoT allows for smart devices such as thermostats, wearables, and home automation systems to be monitored and controlled remotely.");
  window.alert("The Internet of Things (IoT) refers to the network of physical objects, devices, and appliances that are connected to the internet and can communicate with each other. IoT allows for smart devices such as thermostats, wearables, and home automation systems to be monitored and controlled remotely.");
}

else if (message.includes('who was albert einstein')) {
  speak("Albert Einstein was a German-born theoretical physicist best known for his theory of relativity and the equation E=mc². He is one of the most influential scientists of the 20th century and received the Nobel Prize in Physics in 1921 for his discovery of the photoelectric effect.");
  window.alert("Albert Einstein was a German-born theoretical physicist best known for his theory of relativity and the equation E=mc². He is one of the most influential scientists of the 20th century and received the Nobel Prize in Physics in 1921 for his discovery of the photoelectric effect.");
}

else if (message.includes('what is quantum computing')) {
  speak("Quantum computing is a type of computing that takes advantage of the principles of quantum mechanics. Unlike classical computers that use bits to represent data, quantum computers use quantum bits or qubits, which can exist in multiple states simultaneously, enabling them to solve complex problems much faster.");
  window.alert("Quantum computing is a type of computing that takes advantage of the principles of quantum mechanics. Unlike classical computers that use bits to represent data, quantum computers use quantum bits or qubits, which can exist in multiple states simultaneously, enabling them to solve complex problems much faster.");
}

else if (message.includes('what is the human genome')) {
  speak("The human genome is the complete set of genetic information found in human DNA. It contains approximately 3 billion DNA base pairs and holds the instructions for building and maintaining the human body.");
  window.alert("The human genome is the complete set of genetic information found in human DNA. It contains approximately 3 billion DNA base pairs and holds the instructions for building and maintaining the human body.");
}

else if (message.includes('what is a black hole')) {
  speak("A black hole is a region of space where the gravitational pull is so strong that nothing, not even light, can escape from it. Black holes are formed when massive stars collapse under their own gravity at the end of their life cycle.");
  window.alert("A black hole is a region of space where the gravitational pull is so strong that nothing, not even light, can escape from it. Black holes are formed when massive stars collapse under their own gravity at the end of their life cycle.");
}
else if (message.includes('what is machine learning')) {
  speak("Machine learning is a subset of artificial intelligence that involves the development of algorithms that allow computers to learn from and make predictions or decisions based on data. It enables systems to improve over time without being explicitly programmed.");
  window.alert("Machine learning is a subset of artificial intelligence that involves the development of algorithms that allow computers to learn from and make predictions or decisions based on data. It enables systems to improve over time without being explicitly programmed.");
}

else if (message.includes('what is deep learning')) {
  speak("Deep learning is a type of machine learning that uses neural networks with many layers (hence 'deep') to analyze various factors in data. It is used for tasks like image recognition, speech processing, and natural language processing.");
  window.alert("Deep learning is a type of machine learning that uses neural networks with many layers (hence 'deep') to analyze various factors in data. It is used for tasks like image recognition, speech processing, and natural language processing.");
}

else if (message.includes('what is virtual reality')) {
  speak("Virtual reality (VR) is an immersive technology that allows users to experience and interact with a computer-generated environment. It typically requires specialized hardware like VR headsets and controllers, often used for gaming, training simulations, or educational purposes.");
  window.alert("Virtual reality (VR) is an immersive technology that allows users to experience and interact with a computer-generated environment. It typically requires specialized hardware like VR headsets and controllers, often used for gaming, training simulations, or educational purposes.");
}

else if (message.includes('what is augmented reality')) {
  speak("Augmented reality (AR) is a technology that overlays digital content, such as images or sounds, onto the real world through devices like smartphones, tablets, or AR glasses. AR enhances the real-world experience by providing additional information or interactive elements.");
  window.alert("Augmented reality (AR) is a technology that overlays digital content, such as images or sounds, onto the real world through devices like smartphones, tablets, or AR glasses. AR enhances the real-world experience by providing additional information or interactive elements.");
}

else if (message.includes('what is the internet')) {
  speak("The internet is a global network of interconnected computers and servers that allows for the exchange of information and communication across various platforms. It is used for browsing websites, sending emails, streaming videos, and much more.");
  window.alert("The internet is a global network of interconnected computers and servers that allows for the exchange of information and communication across various platforms. It is used for browsing websites, sending emails, streaming videos, and much more.");
}

else if (message.includes('what is cryptocurrency')) {
  speak("Cryptocurrency is a type of digital or virtual currency that uses cryptography for security. Unlike traditional currencies, cryptocurrencies are decentralized and typically operate on blockchain technology. Bitcoin, Ethereum, and Ripple are examples of popular cryptocurrencies.");
  window.alert("Cryptocurrency is a type of digital or virtual currency that uses cryptography for security. Unlike traditional currencies, cryptocurrencies are decentralized and typically operate on blockchain technology. Bitcoin, Ethereum, and Ripple are examples of popular cryptocurrencies.");
}

else if (message.includes('what is a smart city')) {
  speak("A smart city uses digital technology to improve the quality of life for its citizens, enhance sustainability, and optimize resources. This includes the integration of IoT devices for traffic management, waste collection, energy use, and other urban services.");
  window.alert("A smart city uses digital technology to improve the quality of life for its citizens, enhance sustainability, and optimize resources. This includes the integration of IoT devices for traffic management, waste collection, energy use, and other urban services.");
}

else if (message.includes('who invented the light bulb')) {
  speak("The light bulb was invented by Thomas Edison in 1879. While other inventors like Joseph Swan also contributed, Edison is credited with creating the first practical and commercially viable electric light bulb.");
  window.alert("The light bulb was invented by Thomas Edison in 1879. While other inventors like Joseph Swan also contributed, Edison is credited with creating the first practical and commercially viable electric light bulb.");
}

else if (message.includes('who was leonardo da vinci')) {
  speak("Leonardo da Vinci was an Italian Renaissance polymath known for his contributions to art, science, and engineering. His most famous work is the painting 'Mona Lisa,' and he made significant discoveries in anatomy, physics, and mechanics.");
  window.alert("Leonardo da Vinci was an Italian Renaissance polymath known for his contributions to art, science, and engineering. His most famous work is the painting 'Mona Lisa,' and he made significant discoveries in anatomy, physics, and mechanics.");
}

else if (message.includes('what is the speed of sound')) {
  speak("The speed of sound is approximately 343 meters per second (1,125 feet per second) in dry air at 20°C (68°F). The speed can vary depending on the medium and its temperature.");
  window.alert("The speed of sound is approximately 343 meters per second (1,125 feet per second) in dry air at 20°C (68°F). The speed can vary depending on the medium and its temperature.");
}

else if (message.includes('what is the human brain')) {
  speak("The human brain is the central organ of the human nervous system, responsible for processing sensory information, regulating body functions, and enabling cognition, memory, and emotion. It contains about 86 billion neurons and is a vital part of human intelligence and behavior.");
  window.alert("The human brain is the central organ of the human nervous system, responsible for processing sensory information, regulating body functions, and enabling cognition, memory, and emotion. It contains about 86 billion neurons and is a vital part of human intelligence and behavior.");
}

else if (message.includes('what is the largest animal on earth')) {
  speak("The largest animal on Earth is the blue whale. Blue whales can reach lengths of up to 100 feet and weigh as much as 200 tons, making them the largest known animal to have ever existed.");
  window.alert("The largest animal on Earth is the blue whale. Blue whales can reach lengths of up to 100 feet and weigh as much as 200 tons, making them the largest known animal to have ever existed.");
}

else if (message.includes('what is dna')) {
  speak("DNA, or deoxyribonucleic acid, is the molecule that contains the genetic instructions used in the growth, development, and functioning of all living organisms. DNA is composed of two strands that coil around each other to form a double helix.");
  window.alert("DNA, or deoxyribonucleic acid, is the molecule that contains the genetic instructions used in the growth, development, and functioning of all living organisms. DNA is composed of two strands that coil around each other to form a double helix.");
}

else if (message.includes('what is the sahara desert')) {
  speak("The Sahara Desert is the largest hot desert in the world, covering most of North Africa. It spans an area of approximately 9.2 million square kilometers, making it comparable in size to the United States or China. Despite its harsh conditions, the Sahara is home to a variety of desert-adapted plants and animals.");
  window.alert("The Sahara Desert is the largest hot desert in the world, covering most of North Africa. It spans an area of approximately 9.2 million square kilometers, making it comparable in size to the United States or China. Despite its harsh conditions, the Sahara is home to a variety of desert-adapted plants and animals.");
}

else if (message.includes('what is the gobi desert')) {
  speak("The Gobi Desert is a large desert region in northern China and southern Mongolia. It is notable for its extreme temperatures, ranging from scorching hot in summer to freezing cold in winter. The Gobi is known for its unique landscapes, including sand dunes, rocky mountains, and vast steppes.");
  window.alert("The Gobi Desert is a large desert region in northern China and southern Mongolia. It is notable for its extreme temperatures, ranging from scorching hot in summer to freezing cold in winter. The Gobi is known for its unique landscapes, including sand dunes, rocky mountains, and vast steppes.");
}

else if (message.includes('what is the harappan script')) {
  speak("The Harappan script is a writing system used by the Indus Valley Civilization, also known as the Harappan Civilization, around 3300-1300 BCE. It consists of numerous symbols that have been found on seals, pottery, and other artifacts. Despite extensive study, the script remains undeciphered and its language is unknown.");
  window.alert("The Harappan script is a writing system used by the Indus Valley Civilization, also known as the Harappan Civilization, around 3300-1300 BCE. It consists of numerous symbols that have been found on seals, pottery, and other artifacts. Despite extensive study, the script remains undeciphered and its language is unknown.");
}

else if (message.includes('what is the bhakti movement')) {
  speak("The Bhakti movement was a medieval Hindu devotional movement that emphasized love and devotion to God as the path to salvation. It originated in South India in the 7th century and spread northwards. Prominent Bhakti saints include Ramanuja, Kabir, Mirabai, and Guru Nanak. The movement opposed ritualism and caste distinctions.");
  window.alert("The Bhakti movement was a medieval Hindu devotional movement that emphasized love and devotion to God as the path to salvation. It originated in South India in the 7th century and spread northwards. Prominent Bhakti saints include Ramanuja, Kabir, Mirabai, and Guru Nanak. The movement opposed ritualism and caste distinctions.");
}

else if (message.includes('who was swami vivekananda')) {
  speak("Swami Vivekananda was an Indian Hindu monk and a key figure in the introduction of Indian philosophies of Vedanta and Yoga to the Western world. He is best known for his speech at the Parliament of the World's Religions in Chicago in 1893, where he began with 'Sisters and Brothers of America.' Vivekananda emphasized the importance of self-realization and the unity of all religions.");
  window.alert("Swami Vivekananda was an Indian Hindu monk and a key figure in the introduction of Indian philosophies of Vedanta and Yoga to the Western world. He is best known for his speech at the Parliament of the World's Religions in Chicago in 1893, where he began with 'Sisters and Brothers of America.' Vivekananda emphasized the importance of self-realization and the unity of all religions.");
}

else if (message.includes('what was the chipko movement')) {
  speak("The Chipko Movement was a non-violent social and environmental movement in India in the 1970s aimed at protecting trees and forests from being cut down. Villagers, especially women, embraced trees to prevent them from being felled. The movement began in Uttarakhand and became a symbol of environmental conservation and grassroots activism.");
  window.alert("The Chipko Movement was a non-violent social and environmental movement in India in the 1970s aimed at protecting trees and forests from being cut down. Villagers, especially women, embraced trees to prevent them from being felled. The movement began in Uttarakhand and became a symbol of environmental conservation and grassroots activism.");
}

else if (message.includes('who was rani lakshmibai')) {
  speak("Rani Lakshmibai, also known as the Rani of Jhansi, was a queen of the princely state of Jhansi in North India. She was a key figure in the Indian Rebellion of 1857 against British rule. She is remembered for her bravery and leadership in the Battle of Jhansi and became a symbol of resistance against British oppression.");
  window.alert("Rani Lakshmibai, also known as the Rani of Jhansi, was a queen of the princely state of Jhansi in North India. She was a key figure in the Indian Rebellion of 1857 against British rule. She is remembered for her bravery and leadership in the Battle of Jhansi and became a symbol of resistance against British oppression.");
}

else if (message.includes('what was the non-cooperation movement')) {
  speak("The Non-Cooperation Movement was a significant phase of the Indian independence struggle led by Mahatma Gandhi. Launched in 1920, it aimed to resist British rule in India through non-violent means, including boycotting British goods, institutions, and services. The movement marked the first mass-scale participation of Indians in the independence struggle.");
  window.alert("The Non-Cooperation Movement was a significant phase of the Indian independence struggle led by Mahatma Gandhi. Launched in 1920, it aimed to resist British rule in India through non-violent means, including boycotting British goods, institutions, and services. The movement marked the first mass-scale participation of Indians in the independence struggle.");
}

else if (message.includes('who was sardar vallabhbhai patel')) {
  speak("Sardar Vallabhbhai Patel was an Indian statesman and a key leader in the Indian independence movement. He played a crucial role in the integration of princely states into the newly independent India. Patel's efforts earned him the title of 'Iron Man of India.' He was the first Deputy Prime Minister and Home Minister of India.");
  window.alert("Sardar Vallabhbhai Patel was an Indian statesman and a key leader in the Indian independence movement. He played a crucial role in the integration of princely states into the newly independent India. Patel's efforts earned him the title of 'Iron Man of India.' He was the first Deputy Prime Minister and Home Minister of India.");
}

else if (message.includes('what was the quit india movement')) {
  speak("The Quit India Movement, also known as the August Movement, was launched by the Indian National Congress led by Mahatma Gandhi on August 8, 1942. It called for an end to British rule in India. Gandhi's call for 'Do or Die' inspired mass protests and civil disobedience across the country, making it one of the most significant movements in the Indian independence struggle.");
  window.alert("The Quit India Movement, also known as the August Movement, was launched by the Indian National Congress led by Mahatma Gandhi on August 8, 1942. It called for an end to British rule in India. Gandhi's call for 'Do or Die' inspired mass protests and civil disobedience across the country, making it one of the most significant movements in the Indian independence struggle.");
}

else if (message.includes('who was chandragupta maurya')) {
  speak("Chandragupta Maurya was the founder of the Maurya dynasty and the first emperor to unify most of India under one administration. He reigned from 321 to 297 BCE. With the help of his advisor Chanakya, he established a vast empire and a centralized government.");
  window.alert("Chandragupta Maurya was the founder of the Maurya dynasty and the first emperor to unify most of India under one administration. He reigned from 321 to 297 BCE. With the help of his advisor Chanakya, he established a vast empire and a centralized government.");
}

else if (message.includes('what is the bhagavad gita')) {
  speak("The Bhagavad Gita is a 700-verse Hindu scripture that is part of the Indian epic Mahabharata. It is a dialogue between Prince Arjuna and the god Krishna, who serves as his charioteer. The Gita addresses the moral and philosophical dilemmas faced by Arjuna on the battlefield of Kurukshetra.");
  window.alert("The Bhagavad Gita is a 700-verse Hindu scripture that is part of the Indian epic Mahabharata. It is a dialogue between Prince Arjuna and the god Krishna, who serves as his charioteer. The Gita addresses the moral and philosophical dilemmas faced by Arjuna on the battlefield of Kurukshetra.");
}

else if (message.includes('what is the sangam literature')) {
  speak("Sangam literature refers to a body of classical Tamil literature created between 300 BCE and 300 CE. These poems and texts were composed by various poets and cover themes of love, war, governance, and ethics. It is one of the earliest examples of Tamil literature and provides insight into early South Indian culture.");
  window.alert("Sangam literature refers to a body of classical Tamil literature created between 300 BCE and 300 CE. These poems and texts were composed by various poets and cover themes of love, war, governance, and ethics. It is one of the earliest examples of Tamil literature and provides insight into early South Indian culture.");
}

else if (message.includes('who was rajendra chola')) {
  speak("Rajendra Chola was a ruler of the Chola dynasty who reigned from 1014 to 1044 CE. He expanded the Chola empire beyond South India to Southeast Asia, including parts of present-day Indonesia, Malaysia, and Thailand. His naval expeditions and military conquests marked the peak of Chola power and influence.");
  window.alert("Rajendra Chola was a ruler of the Chola dynasty who reigned from 1014 to 1044 CE. He expanded the Chola empire beyond South India to Southeast Asia, including parts of present-day Indonesia, Malaysia, and Thailand. His naval expeditions and military conquests marked the peak of Chola power and influence.");
}

else if (message.includes('what was the indian independence act')) {
  speak("The Indian Independence Act was an act of the Parliament of the United Kingdom that granted independence to India and Pakistan on August 15, 1947. It led to the partition of British India into two separate dominions, India and Pakistan, and marked the end of British rule in the subcontinent.");
  window.alert("The Indian Independence Act was an act of the Parliament of the United Kingdom that granted independence to India and Pakistan on August 15, 1947. It led to the partition of British India into two separate dominions, India and Pakistan, and marked the end of British rule in the subcontinent.");
}

else if (message.includes('who was jawaharlal nehru')) {
  speak("Jawaharlal Nehru was the first prime minister of independent India, serving from 1947 until his death in 1964. A central figure in Indian politics before and after independence, he was a key leader of the Indian National Congress and a close associate of Mahatma Gandhi. Nehru is known for his vision of a secular, socialist India.");
  window.alert("Jawaharlal Nehru was the first prime minister of independent India, serving from 1947 until his death in 1964. A central figure in Indian politics before and after independence, he was a key leader of the Indian National Congress and a close associate of Mahatma Gandhi. Nehru is known for his vision of a secular, socialist India.");
}

else if (message.includes('what was the sepoy mutiny')) {
  speak("The Sepoy Mutiny, also known as the Indian Rebellion of 1857, was a major uprising against British rule in India. It began as a mutiny of sepoys, Indian soldiers in the British East India Company's army, but soon escalated into a widespread revolt involving various regions and communities. It led to the end of the company's rule and the establishment of direct British control over India.");
  window.alert("The Sepoy Mutiny, also known as the Indian Rebellion of 1857, was a major uprising against British rule in India. It began as a mutiny of sepoys, Indian soldiers in the British East India Company's army, but soon escalated into a widespread revolt involving various regions and communities. It led to the end of the company's rule and the establishment of direct British control over India.");
}

else if (message.includes('who was subhas chandra bose')) {
  speak("Subhas Chandra Bose was an Indian nationalist and leader of the Indian National Army (INA) during World War II. He sought to gain India's independence from British rule by allying with Axis powers. Bose is remembered for his militant approach to independence and his slogan 'Give me blood, and I will give you freedom.'");
  window.alert("Subhas Chandra Bose was an Indian nationalist and leader of the Indian National Army (INA) during World War II. He sought to gain India's independence from British rule by allying with Axis powers. Bose is remembered for his militant approach to independence and his slogan 'Give me blood, and I will give you freedom.'");
}

else if (message.includes('what was the delhi sultanate')) {
  speak("The Delhi Sultanate was a series of five dynasties that ruled northern India between 1206 and 1526. These dynasties included the Mamluk, Khalji, Tughlaq, Sayyid, and Lodhi. The Delhi Sultanate is known for its contributions to Indian culture, architecture, and the spread of Islam in the region.");
  window.alert("The Delhi Sultanate was a series of five dynasties that ruled northern India between 1206 and 1526. These dynasties included the Mamluk, Khalji, Tughlaq, Sayyid, and Lodhi. The Delhi Sultanate is known for its contributions to Indian culture, architecture, and the spread of Islam in the region.");
}

else if (message.includes('who was shivaji')) {
  speak("Shivaji was a Maratha warrior king and the founder of the Maratha Empire in western India in the 17th century. He is celebrated for his innovative military tactics, fortification strategies, and administration. Shivaji is a revered figure in Indian history and a symbol of resistance against Mughal rule.");
  window.alert("Shivaji was a Maratha warrior king and the founder of the Maratha Empire in western India in the 17th century. He is celebrated for his innovative military tactics, fortification strategies, and administration. Shivaji is a revered figure in Indian history and a symbol of resistance against Mughal rule.");
}

else if (message.includes('what was the vijayanagara empire')) {
  speak("The Vijayanagara Empire was a South Indian empire based in the Deccan Plateau region, established in 1336 by Harihara I and Bukka Raya I. Known for its patronage of art, architecture, and literature, the empire reached its zenith under rulers like Krishnadevaraya. It played a crucial role in resisting Muslim invasions in South India.");
  window.alert("The Vijayanagara Empire was a South Indian empire based in the Deccan Plateau region, established in 1336 by Harihara I and Bukka Raya I. Known for its patronage of art, architecture, and literature, the empire reached its zenith under rulers like Krishnadevaraya. It played a crucial role in resisting Muslim invasions in South India.");
}

else if (message.includes('who were the cholas')) {
  speak("The Cholas were a South Indian dynasty that ruled from the 9th to the 13th centuries, known for their naval dominance, administrative innovations, and patronage of Tamil culture. They built remarkable temples like the Brihadeeswarar Temple and expanded their influence across Southeast Asia.");
  window.alert("The Cholas were a South Indian dynasty that ruled from the 9th to the 13th centuries, known for their naval dominance, administrative innovations, and patronage of Tamil culture. They built remarkable temples like the Brihadeeswarar Temple and expanded their influence across Southeast Asia.");
}

else if (message.includes('what was the indus valley civilization')) {
  speak("The Indus Valley Civilization was an ancient civilization that flourished in the Indus River basin, primarily in present-day Pakistan and northwest India, around 3300 to 1300 BCE. Known for its advanced urban planning, architecture, and social organization, major sites include Harappa and Mohenjo-Daro.");
  window.alert("The Indus Valley Civilization was an ancient civilization that flourished in the Indus River basin, primarily in present-day Pakistan and northwest India, around 3300 to 1300 BCE. Known for its advanced urban planning, architecture, and social organization, major sites include Harappa and Mohenjo-Daro.");
}

else if (message.includes('who were the aryans')) {
  speak("The Aryans were a group of nomadic tribes who migrated to the Indian subcontinent around 1500 BCE. They are believed to have brought with them the Vedic culture, which laid the foundations for Hinduism. The period of their dominance is known as the Vedic Age.");
  window.alert("The Aryans were a group of nomadic tribes who migrated to the Indian subcontinent around 1500 BCE. They are believed to have brought with them the Vedic culture, which laid the foundations for Hinduism. The period of their dominance is known as the Vedic Age.");
}

else if (message.includes('what is the mahabharata')) {
  speak("The Mahabharata is one of the two major Sanskrit epics of ancient India, the other being the Ramayana. Attributed to the sage Vyasa, it is an epic narrative of the Kurukshetra War and the fates of the Kaurava and the Pandava princes. It also includes the Bhagavad Gita.");
  window.alert("The Mahabharata is one of the two major Sanskrit epics of ancient India, the other being the Ramayana. Attributed to the sage Vyasa, it is an epic narrative of the Kurukshetra War and the fates of the Kaurava and the Pandava princes. It also includes the Bhagavad Gita.");
}

else if (message.includes('what is the ramayana')) {
  speak("The Ramayana is one of the two major Sanskrit epics of ancient India, attributed to the sage Valmiki. It narrates the life of Prince Rama, his exile, the abduction of his wife Sita by the demon king Ravana, and Rama's journey to rescue her. It is a key text in Hindu literature.");
  window.alert("The Ramayana is one of the two major Sanskrit epics of ancient India, attributed to the sage Valmiki. It narrates the life of Prince Rama, his exile, the abduction of his wife Sita by the demon king Ravana, and Rama's journey to rescue her. It is a key text in Hindu literature.");
}

else if (message.includes('what is social engineering')) {
  speak("Social engineering is a technique used by attackers to manipulate individuals into divulging confidential information or performing actions that compromise security. It relies on human psychology rather than technical hacking methods. Examples include phishing, pretexting, and baiting.");
  window.alert("Social engineering is a technique used by attackers to manipulate individuals into divulging confidential information or performing actions that compromise security. It relies on human psychology rather than technical hacking methods. Examples include phishing, pretexting, and baiting.");
}

else if (message.includes('what is a firewall')) {
  speak("A firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted network and untrusted networks, such as the internet, to prevent unauthorized access and protect against cyber threats.");
  window.alert("A firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted network and untrusted networks, such as the internet, to prevent unauthorized access and protect against cyber threats.");
}

else if (message.includes('what is a ddos attack')) {
  speak("A distributed denial-of-service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service, or network by overwhelming it with a flood of internet traffic. Attackers use multiple compromised systems to generate a large amount of traffic, making the target unavailable to legitimate users.");
  window.alert("A distributed denial-of-service (DDoS) attack is a malicious attempt to disrupt the normal traffic of a targeted server, service, or network by overwhelming it with a flood of internet traffic. Attackers use multiple compromised systems to generate a large amount of traffic, making the target unavailable to legitimate users.");
}

else if (message.includes('what is encryption')) {
  speak("Encryption is the process of converting data into a code to prevent unauthorized access. It uses algorithms to transform readable data (plaintext) into unreadable data (ciphertext), which can only be decoded back into plaintext with a specific key. Encryption is widely used to secure sensitive information in transit and at rest.");
  window.alert("Encryption is the process of converting data into a code to prevent unauthorized access. It uses algorithms to transform readable data (plaintext) into unreadable data (ciphertext), which can only be decoded back into plaintext with a specific key. Encryption is widely used to secure sensitive information in transit and at rest.");
}

else if (message.includes('what is a quadratic equation')) {
  speak("A quadratic equation is a second-order polynomial equation in a single variable x, with the form ax² + bx + c = 0, where a, b, and c are constants, and a ≠ 0. The solutions to the quadratic equation are found using the quadratic formula: x = (-b ± √(b² - 4ac)) / (2a).");
  window.alert("A quadratic equation is a second-order polynomial equation in a single variable x, with the form ax² + bx + c = 0, where a, b, and c are constants, and a ≠ 0. The solutions to the quadratic equation are found using the quadratic formula: x = (-b ± √(b² - 4ac)) / (2a).");
}

else if (message.includes('what is a matrix')) {
  speak("A matrix is a rectangular array of numbers, symbols, or expressions arranged in rows and columns. Matrices are used in various branches of mathematics to represent linear transformations, solve systems of linear equations, and perform operations such as addition, multiplication, and finding determinants.");
  window.alert("A matrix is a rectangular array of numbers, symbols, or expressions arranged in rows and columns. Matrices are used in various branches of mathematics to represent linear transformations, solve systems of linear equations, and perform operations such as addition, multiplication, and finding determinants.");
}

else if (message.includes('what is a vector')) {
  speak("A vector is a mathematical object that has both magnitude and direction. Vectors are used to represent quantities such as force, velocity, and displacement. In a coordinate system, a vector is typically represented as an ordered pair or triplet of numbers.");
  window.alert("A vector is a mathematical object that has both magnitude and direction. Vectors are used to represent quantities such as force, velocity, and displacement. In a coordinate system, a vector is typically represented as an ordered pair or triplet of numbers.");
}

else if (message.includes('what is a derivative')) {
  speak("A derivative represents the rate of change of a function with respect to a variable. It is a fundamental concept in calculus, and the derivative of a function f(x) at a point x is denoted as f'(x) or df/dx. The derivative measures how the function value changes as its input changes.");
  window.alert("A derivative represents the rate of change of a function with respect to a variable. It is a fundamental concept in calculus, and the derivative of a function f(x) at a point x is denoted as f'(x) or df/dx. The derivative measures how the function value changes as its input changes.");
}

else if (message.includes('what is an integral')) {
  speak("An integral is a mathematical concept that represents the area under a curve or the accumulation of quantities. There are two main types of integrals: definite integrals, which compute the area under a curve between two points, and indefinite integrals, which represent the antiderivative of a function.");
  window.alert("An integral is a mathematical concept that represents the area under a curve or the accumulation of quantities. There are two main types of integrals: definite integrals, which compute the area under a curve between two points, and indefinite integrals, which represent the antiderivative of a function.");
}

else if (message.includes('what is probability')) {
  speak("Probability is a measure of the likelihood that an event will occur. It is expressed as a number between 0 and 1, where 0 indicates impossibility and 1 indicates certainty. Probability is used to quantify uncertainty and is fundamental to the field of statistics.");
  window.alert("Probability is a measure of the likelihood that an event will occur. It is expressed as a number between 0 and 1, where 0 indicates impossibility and 1 indicates certainty. Probability is used to quantify uncertainty and is fundamental to the field of statistics.");
}

else if (message.includes('what is a rational number')) {
  speak("A rational number is a number that can be expressed as the quotient or fraction p/q of two integers, where p is the numerator and q is the denominator, and q is not equal to zero. Examples of rational numbers include 1/2, -3/4, and 5.");
  window.alert("A rational number is a number that can be expressed as the quotient or fraction p/q of two integers, where p is the numerator and q is the denominator, and q is not equal to zero. Examples of rational numbers include 1/2, -3/4, and 5.");
}

else if (message.includes('what is an irrational number')) {
  speak("An irrational number is a number that cannot be expressed as a simple fraction or ratio of two integers. Irrational numbers have non-repeating, non-terminating decimal expansions. Examples of irrational numbers include √2, π, and e.");
  window.alert("An irrational number is a number that cannot be expressed as a simple fraction or ratio of two integers. Irrational numbers have non-repeating, non-terminating decimal expansions. Examples of irrational numbers include √2, π, and e.");
}

else if (message.includes('what is motion capture')) {
  speak("motion capture, often abbreviated as mocap, is a technology used to record the movement of objects or people. in filmmaking, it involves recording an actor's movements and using that data to animate a digital character in a computer-generated environment. it has been used in films like 'avatar,' 'the lord of the rings,' and 'planet of the apes.'");
  window.alert("motion capture, often abbreviated as mocap, is a technology used to record the movement of objects or people. in filmmaking, it involves recording an actor's movements and using that data to animate a digital character in a computer-generated environment. it has been used in films like 'avatar,' 'the lord of the rings,' and 'planet of the apes.'");
}

else if (message.includes('who is greta gerwig')) {
  speak("greta gerwig is an american actress, screenwriter, and director known for her work in independent films and for her directorial efforts. she has directed and written critically acclaimed films such as 'lady bird' and 'little women.' gerwig is known for her unique voice and ability to capture the intricacies of human relationships and personal growth.");
  window.alert("greta gerwig is an american actress, screenwriter, and director known for her work in independent films and for her directorial efforts. she has directed and written critically acclaimed films such as 'lady bird' and 'little women.' gerwig is known for her unique voice and ability to capture the intricacies of human relationships and personal growth.");
}

else if (message.includes('what is a cult film')) {
  speak("a cult film is a movie that has acquired a dedicated, passionate fanbase, often despite lacking mainstream success. these films may have unconventional themes, quirky characters, or a distinct style that resonates with a specific audience. examples include 'the rocky horror picture show,' 'fight club,' and 'the big lebowski.'");
  window.alert("a cult film is a movie that has acquired a dedicated, passionate fanbase, often despite lacking mainstream success. these films may have unconventional themes, quirky characters, or a distinct style that resonates with a specific audience. examples include 'the rocky horror picture show,' 'fight club,' and 'the big lebowski.'");
}

else if (message.includes('what is an anthology film')) {
  speak("an anthology film is a movie consisting of several different short films, often tied together by a common theme, premise, or framing device. each segment is usually directed by a different filmmaker. examples include 'pulp fiction,' 'the ballad of buster scruggs,' and 'v/h/s.'");
  window.alert("an anthology film is a movie consisting of several different short films, often tied together by a common theme, premise, or framing device. each segment is usually directed by a different filmmaker. examples include 'pulp fiction,' 'the ballad of buster scruggs,' and 'v/h/s.'");
}

else if (message.includes('what is the criterion collection')) {
  speak("the criterion collection is a video distribution company known for licensing and releasing important classic and contemporary films. criterion is known for its high-quality restorations, extensive supplemental materials, and essays. it aims to provide cinephiles with the definitive versions of important films.");
  window.alert("the criterion collection is a video distribution company known for licensing and releasing important classic and contemporary films. criterion is known for its high-quality restorations, extensive supplemental materials, and essays. it aims to provide cinephiles with the definitive versions of important films.");
}

else if (message.includes('who is spike lee')) {
  speak("spike lee is an american film director, producer, writer, and actor known for his films that examine race relations, political issues, and urban crime and poverty. notable films include 'do the right thing,' 'malcolm x,' '25th hour,' and 'blackkklansman.' lee's work is known for its provocative themes and innovative style.");
  window.alert("spike lee is an american film director, producer, writer, and actor known for his films that examine race relations, political issues, and urban crime and poverty. notable films include 'do the right thing,' 'malcolm x,' '25th hour,' and 'blackkklansman.' lee's work is known for its provocative themes and innovative style.");
}

else if (message.includes('what is an art-house film')) {
  speak("an art-house film is a type of film that is intended to be a serious, artistic work rather than a piece of popular entertainment. these films often focus on character development and mood, and they may be experimental in nature. art-house films are typically shown in smaller, independent theaters rather than mainstream cinemas. examples include 'amour,' 'the tree of life,' and 'blue is the warmest color.'");
  window.alert("an art-house film is a type of film that is intended to be a serious, artistic work rather than a piece of popular entertainment. these films often focus on character development and mood, and they may be experimental in nature. art-house films are typically shown in smaller, independent theaters rather than mainstream cinemas. examples include 'amour,' 'the tree of life,' and 'blue is the warmest color.'");
}

else if (message.includes('what is a screenplay')) {
  speak("a screenplay is a written work by screenwriters that serves as the script for a film or television show. it includes the dialogue, character actions, and detailed descriptions of scenes and settings. a screenplay provides the blueprint for the visual storytelling of the film.");
  window.alert("a screenplay is a written work by screenwriters that serves as the script for a film or television show. it includes the dialogue, character actions, and detailed descriptions of scenes and settings. a screenplay provides the blueprint for the visual storytelling of the film.");
}

else if (message.includes('what is a coming-of-age film')) {
  speak("a coming-of-age film is a genre that focuses on the growth and development of a protagonist from youth to adulthood. these films often explore themes of identity, sexuality, and personal discovery. examples include 'stand by me,' 'the breakfast club,' and 'call me by your name.'");
  window.alert("a coming-of-age film is a genre that focuses on the growth and development of a protagonist from youth to adulthood. these films often explore themes of identity, sexuality, and personal discovery. examples include 'stand by me,' 'the breakfast club,' and 'call me by your name.'");
}

else if (message.includes('what is a heist film')) {
  speak("a heist film is a subgenre of crime film that focuses on the planning, execution, and aftermath of a robbery or theft. these films typically feature elaborate schemes, tension, and plot twists. examples include 'oceans eleven,' 'heat,' and 'the italian job.'");
  window.alert("a heist film is a subgenre of crime film that focuses on the planning, execution, and aftermath of a robbery or theft. these films typically feature elaborate schemes, tension, and plot twists. examples include 'oceans eleven,' 'heat,' and 'the italian job.'");
}

else if (message.includes('what is german expressionism')) {
  speak("german expressionism is a cinematic movement that emerged in germany in the 1920s, characterized by its use of distorted sets, stark lighting, and exaggerated performances to convey emotional states and themes of madness and betrayal. notable films include 'the cabinet of dr. caligari,' 'nosferatu,' and 'metropolis.'");
  window.alert("german expressionism is a cinematic movement that emerged in germany in the 1920s, characterized by its use of distorted sets, stark lighting, and exaggerated performances to convey emotional states and themes of madness and betrayal. notable films include 'the cabinet of dr. caligari,' 'nosferatu,' and 'metropolis.'");
}

else if (message.includes('what is new hollywood')) {
  speak("new hollywood, also known as the hollywood renaissance, refers to a period in the late 1960s to early 1980s when a new generation of young filmmakers came to prominence in the united states. they brought a fresh, innovative approach to filmmaking, often with more complex narratives and stylistic experimentation. notable directors from this era include martin scorsese, francis ford coppola, and steven spielberg.");
  window.alert("new hollywood, also known as the hollywood renaissance, refers to a period in the late 1960s to early 1980s when a new generation of young filmmakers came to prominence in the united states. they brought a fresh, innovative approach to filmmaking, often with more complex narratives and stylistic experimentation. notable directors from this era include martin scorsese, francis ford coppola, and steven spielberg.");
}

else if (message.includes('who is orson welles')) {
  speak("orson welles was an american actor, director, writer, and producer who is considered one of the most influential figures in the history of cinema. his first feature film, 'citizen kane,' is often cited as the greatest film ever made. welles was known for his innovative techniques in both film and radio.");
  window.alert("orson welles was an american actor, director, writer, and producer who is considered one of the most influential figures in the history of cinema. his first feature film, 'citizen kane,' is often cited as the greatest film ever made. welles was known for his innovative techniques in both film and radio.");
}

else if (message.includes('what is surrealist cinema')) {
  speak("surrealist cinema is a genre of film characterized by its use of dream-like visuals, irrational narratives, and illogical sequences. it aims to explore the subconscious mind and challenge conventional notions of reality. notable examples include luis buñuel's 'un chien andalou' and 'the discreet charm of the bourgeoisie.'");
  window.alert("surrealist cinema is a genre of film characterized by its use of dream-like visuals, irrational narratives, and illogical sequences. it aims to explore the subconscious mind and challenge conventional notions of reality. notable examples include luis buñuel's 'un chien andalou' and 'the discreet charm of the bourgeoisie.'");
}

else if (message.includes('what is the academy awards')) {
  speak("the academy awards, also known as the oscars, are a set of awards given annually by the academy of motion picture arts and sciences to recognize excellence in the film industry. categories include best picture, best director, best actor, best actress, and many others. the oscars are one of the most prestigious awards in the film industry.");
  window.alert("the academy awards, also known as the oscars, are a set of awards given annually by the academy of motion picture arts and sciences to recognize excellence in the film industry. categories include best picture, best director, best actor, best actress, and many others. the oscars are one of the most prestigious awards in the film industry.");
}

else if (message.includes('what is a dolly shot')) {
  speak("a dolly shot is a type of camera movement where the camera is placed on a wheeled platform called a dolly and moved along tracks. this allows for smooth, controlled motion, often used to follow a subject or reveal a scene gradually. dolly shots are commonly used to add dynamism and depth to a scene.");
  window.alert("a dolly shot is a type of camera movement where the camera is placed on a wheeled platform called a dolly and moved along tracks. this allows for smooth, controlled motion, often used to follow a subject or reveal a scene gradually. dolly shots are commonly used to add dynamism and depth to a scene.");
}

else if (message.includes('what is cgi')) {
  speak("cgi stands for computer-generated imagery, which is the use of computer graphics to create or enhance visual content in films, television, and other media. cgi is used to create realistic environments, characters, and special effects that would be difficult or impossible to achieve with practical effects. examples include the 'avatar' movies, 'jurassic park,' and 'the avengers' series.");
  window.alert("cgi stands for computer-generated imagery, which is the use of computer graphics to create or enhance visual content in films, television, and other media. cgi is used to create realistic environments, characters, and special effects that would be difficult or impossible to achieve with practical effects. examples include the 'avatar' movies, 'jurassic park,' and 'the avengers' series.");
}

else if (message.includes('who is guillermo del toro')) {
  speak("guillermo del toro is a mexican film director, producer, screenwriter, and author known for his dark fantasy and horror films. his works often feature fantastical elements and elaborate visual style. notable films include 'pan's labyrinth,' 'the shape of water,' and 'pacific rim.'");
  window.alert("guillermo del toro is a mexican film director, producer, screenwriter, and author known for his dark fantasy and horror films. his works often feature fantastical elements and elaborate visual style. notable films include 'pan's labyrinth,' 'the shape of water,' and 'pacific rim.'");
}

else if (message.includes('what is an independent film')) {
  speak("an independent film, or indie film, is a film produced outside the major studio system. these films often have lower budgets and more creative freedom than mainstream productions. indie films are typically made by independent filmmakers and are known for their unique storytelling and artistic expression. examples include 'little miss sunshine,' 'moonlight,' and 'lady bird.'");
  window.alert("an independent film, or indie film, is a film produced outside the major studio system. these films often have lower budgets and more creative freedom than mainstream productions. indie films are typically made by independent filmmakers and are known for their unique storytelling and artistic expression. examples include 'little miss sunshine,' 'moonlight,' and 'lady bird.'");
}

else if (message.includes('what is a sequel')) {
  speak("a sequel is a film that continues the story of, or expands upon, a previous film. sequels often retain the same characters and settings as the original film and aim to capitalize on the success of the predecessor. examples include 'the godfather part ii,' 'the empire strikes back,' and 'toy story 2.'");
  window.alert("a sequel is a film that continues the story of, or expands upon, a previous film. sequels often retain the same characters and settings as the original film and aim to capitalize on the success of the predecessor. examples include 'the godfather part ii,' 'the empire strikes back,' and 'toy story 2.'");
}

else if (message.includes('what is a reboot')) {
  speak("a reboot is a film that discards all continuity in an established series in order to recreate its characters, timeline, and backstory from the beginning. reboots are often used to refresh a franchise for a new audience. examples include 'batman begins,' 'casino royale,' and 'ghostbusters' (2016).");
  window.alert("a reboot is a film that discards all continuity in an established series in order to recreate its characters, timeline, and backstory from the beginning. reboots are often used to refresh a franchise for a new audience. examples include 'batman begins,' 'casino royale,' and 'ghostbusters' (2016).");
}

else if (message.includes('what is the golden globes')) {
  speak("the golden globes are awards presented annually by the hollywood foreign press association (hfpa) to recognize excellence in film and television, both domestic and foreign. the awards are a major part of the film industry's awards season and are considered a precursor to the academy awards.");
  window.alert("the golden globes are awards presented annually by the hollywood foreign press association (hfpa) to recognize excellence in film and television, both domestic and foreign. the awards are a major part of the film industry's awards season and are considered a precursor to the academy awards.");
}

else if (message.includes('what is the cannes film festival')) {
  speak("the cannes film festival is an annual film festival held in cannes, france, which previews new films of all genres from around the world. founded in 1946, it is one of the most prestigious and publicized film festivals. the top prize awarded at the festival is the palme d'or (golden palm).");
  window.alert("the cannes film festival is an annual film festival held in cannes, france, which previews new films of all genres from around the world. founded in 1946, it is one of the most prestigious and publicized film festivals. the top prize awarded at the festival is the palme d'or (golden palm).");
}

else if (message.includes('who is christopher nolan')) {
  speak("christopher nolan is a british-american film director, producer, and screenwriter known for his complex narratives and innovative storytelling techniques. some of his notable films include 'memento,' 'the dark knight trilogy,' 'inception,' 'interstellar,' and 'dunkirk.' nolan's work is often characterized by its exploration of time and human perception.");
  window.alert("christopher nolan is a british-american film director, producer, and screenwriter known for his complex narratives and innovative storytelling techniques. some of his notable films include 'memento,' 'the dark knight trilogy,' 'inception,' 'interstellar,' and 'dunkirk.' nolan's work is often characterized by its exploration of time and human perception.");
}

else if (message.includes('what is an auteur')) {
  speak("an auteur is a filmmaker whose personal influence and artistic control over a movie are so significant that they are regarded as the author of the movie. the auteur theory suggests that a director's creative vision is often distinct and recognizable. notable auteurs include alfred hitchcock, stanley kubrick, and quentin tarantino.");
  window.alert("an auteur is a filmmaker whose personal influence and artistic control over a movie are so significant that they are regarded as the author of the movie. the auteur theory suggests that a director's creative vision is often distinct and recognizable. notable auteurs include alfred hitchcock, stanley kubrick, and quentin tarantino.");
}

else if (message.includes('what is an animated film')) {
  speak("an animated film is a motion picture created through the process of animation, where images are manipulated to appear as moving pictures. traditional animation involves hand-drawn frames, while modern animation often uses computer-generated imagery (cgi). notable animated films include 'toy story,' 'spirited away,' and 'frozen.'");
  window.alert("an animated film is a motion picture created through the process of animation, where images are manipulated to appear as moving pictures. traditional animation involves hand-drawn frames, while modern animation often uses computer-generated imagery (cgi). notable animated films include 'toy story,' 'spirited away,' and 'frozen.'");
}

else if (message.includes('what is a jump cut')) {
  speak("a jump cut is an editing technique in which two sequential shots of the same subject are taken from slightly different angles or positions. this creates a jarring or disjointed effect, often used to convey the passage of time or to emphasize a sudden change. it is a common technique in experimental and avant-garde films.");
  window.alert("a jump cut is an editing technique in which two sequential shots of the same subject are taken from slightly different angles or positions. this creates a jarring or disjointed effect, often used to convey the passage of time or to emphasize a sudden change. it is a common technique in experimental and avant-garde films.");
}

else if (message.includes('what is a macguffin')) {
  speak("a macguffin is an object, event, or character in a film or story that serves to set and keep the plot in motion despite lacking intrinsic importance. it is often a mysterious or valuable item that the characters are focused on. alfred hitchcock popularized the term and frequently used macguffins in his films.");
  window.alert("a macguffin is an object, event, or character in a film or story that serves to set and keep the plot in motion despite lacking intrinsic importance. it is often a mysterious or valuable item that the characters are focused on. alfred hitchcock popularized the term and frequently used macguffins in his films.");
}

else if (message.includes('what is a documentary film')) {
  speak("a documentary film is a non-fictional motion picture intended to document reality for the purposes of instruction, education, or maintaining a historical record. documentaries often focus on real-life events, people, or issues and aim to present factual information in an engaging way. examples include 'bowling for columbine,' 'march of the penguins,' and 'supersize me.'");
  window.alert("a documentary film is a non-fictional motion picture intended to document reality for the purposes of instruction, education, or maintaining a historical record. documentaries often focus on real-life events, people, or issues and aim to present factual information in an engaging way. examples include 'bowling for columbine,' 'march of the penguins,' and 'supersize me.'");
}

else if (message.includes('what is a biopic')) {
  speak("a biopic, short for 'biographical picture,' is a film that dramatizes the life of a real person, typically someone well-known or historically significant. biopics aim to portray key events and personal experiences from the subject's life. notable biopics include 'lincoln,' 'the theory of everything,' and 'bohemian rhapsody.'");
  window.alert("a biopic, short for 'biographical picture,' is a film that dramatizes the life of a real person, typically someone well-known or historically significant. biopics aim to portray key events and personal experiences from the subject's life. notable biopics include 'lincoln,' 'the theory of everything,' and 'bohemian rhapsody.'");
}

else if (message.includes('who is martin scorsese')) {
  speak("martin scorsese is an american film director, producer, screenwriter, and actor. he is widely regarded as one of the most significant and influential filmmakers in cinema history. known for his work in the crime and drama genres, his notable films include 'taxi driver,' 'goodfellas,' 'the departed,' and 'the irishman.'");
  window.alert("martin scorsese is an american film director, producer, screenwriter, and actor. he is widely regarded as one of the most significant and influential filmmakers in cinema history. known for his work in the crime and drama genres, his notable films include 'taxi driver,' 'goodfellas,' 'the departed,' and 'the irishman.'");
}

else if (message.includes('what is italian neorealism')) {
  speak("italian neorealism is a film movement that emerged in italy after world war ii, characterized by stories set among the poor and working class, filmed on location, often using non-professional actors. the movement's aim was to portray the struggles of everyday life authentically. notable films include 'rome, open city,' 'bicycle thieves,' and 'la terra trema.'");
  window.alert("italian neorealism is a film movement that emerged in italy after world war ii, characterized by stories set among the poor and working class, filmed on location, often using non-professional actors. the movement's aim was to portray the struggles of everyday life authentically. notable films include 'rome, open city,' 'bicycle thieves,' and 'la terra trema.'");
}

else if (message.includes('what is a silent film')) {
  speak("a silent film is a film with no synchronized recorded sound, especially spoken dialogue. in silent films, dialogue is conveyed through muted gestures, mime, and title cards. the era of silent films lasted from the late 19th century until the late 1920s, with notable films including 'the birth of a nation,' 'metropolis,' and 'the general.'");
  window.alert("a silent film is a film with no synchronized recorded sound, especially spoken dialogue. in silent films, dialogue is conveyed through muted gestures, mime, and title cards. the era of silent films lasted from the late 19th century until the late 1920s, with notable films including 'the birth of a nation,' 'metropolis,' and 'the general.'");
}

else if (message.includes('what is the studio system')) {
  speak("the studio system was the method of film production and distribution dominated by a small number of major studios in hollywood from the 1920s to the 1950s. this system was characterized by vertical integration, where studios controlled all aspects of production, distribution, and exhibition. the major studios included paramount, warner bros., mgm, and fox.");
  window.alert("the studio system was the method of film production and distribution dominated by a small number of major studios in hollywood from the 1920s to the 1950s. this system was characterized by vertical integration, where studios controlled all aspects of production, distribution, and exhibition. the major studios included paramount, warner bros., mgm, and fox.");
}

else if (message.includes('who is stanley kubrick')) {
  speak("stanley kubrick was an american film director, producer, screenwriter, and photographer. he is widely regarded as one of the greatest filmmakers of all time, known for his meticulous craftsmanship and diverse range of films. some of his notable works include '2001: a space odyssey,' 'a clockwork orange,' 'the shining,' and 'full metal jacket.'");
  window.alert("stanley kubrick was an american film director, producer, screenwriter, and photographer. he is widely regarded as one of the greatest filmmakers of all time, known for his meticulous craftsmanship and diverse range of films. some of his notable works include '2001: a space odyssey,' 'a clockwork orange,' 'the shining,' and 'full metal jacket.'");
}

else if (message.includes('what is a film festival')) {
  speak("a film festival is an organized, extended presentation of films in one or more cinemas or screening venues, usually in a single city or region. film festivals provide filmmakers with the opportunity to showcase their work, and they often include awards and competitions. famous film festivals include the cannes film festival, the sundance film festival, and the toronto international film festival.");
  window.alert("a film festival is an organized, extended presentation of films in one or more cinemas or screening venues, usually in a single city or region. film festivals provide filmmakers with the opportunity to showcase their work, and they often include awards and competitions. famous film festivals include the cannes film festival, the sundance film festival, and the toronto international film festival.");
}

else if (message.includes('who is quentin tarantino')) {
  speak("quentin tarantino is an american film director, screenwriter, producer, and actor known for his distinctive style that blends violence, pop culture references, and non-linear storytelling. some of his notable films include 'pulp fiction,' 'kill bill,' 'django unchained,' and 'once upon a time in hollywood.'");
  window.alert("quentin tarantino is an american film director, screenwriter, producer, and actor known for his distinctive style that blends violence, pop culture references, and non-linear storytelling. some of his notable films include 'pulp fiction,' 'kill bill,' 'django unchained,' and 'once upon a time in hollywood.'");
}

else if (message.includes('what is a film studio')) {
  speak("a film studio is a major entertainment company or motion picture company that has the financial resources and infrastructure to produce, distribute, and market films. well-known film studios include warner bros., universal pictures, paramount pictures, and walt disney studios.");
  window.alert("a film studio is a major entertainment company or motion picture company that has the financial resources and infrastructure to produce, distribute, and market films. well-known film studios include warner bros., universal pictures, paramount pictures, and walt disney studios.");
}

else if (message.includes('what is method acting')) {
  speak("method acting is a technique of acting in which actors immerse themselves in their characters by drawing on their own emotions, memories, and experiences to deliver a more realistic performance. this approach was popularized by practitioners such as konstantin stanislavski, lee strasberg, and actors like marlon brando and robert de niro.");
  window.alert("method acting is a technique of acting in which actors immerse themselves in their characters by drawing on their own emotions, memories, and experiences to deliver a more realistic performance. this approach was popularized by practitioners such as konstantin stanislavski, lee strasberg, and actors like marlon brando and robert de niro.");
}

else if (message.includes('what is a close-up shot')) {
  speak("a close-up shot is a type of camera shot that tightly frames a person or object. it is used to show detail and convey emotions, often focusing on a character's face to highlight their reactions or feelings.");
  window.alert("a close-up shot is a type of camera shot that tightly frames a person or object. it is used to show detail and convey emotions, often focusing on a character's face to highlight their reactions or feelings.");
}

else if (message.includes('what is a montage')) {
  speak("a montage is a film editing technique that involves piecing together a series of short shots or clips to condense time, space, and information. it is often used to show the passage of time, the development of a character, or the unfolding of a theme. montages are commonly accompanied by music to enhance the narrative.");
  window.alert("a montage is a film editing technique that involves piecing together a series of short shots or clips to condense time, space, and information. it is often used to show the passage of time, the development of a character, or the unfolding of a theme. montages are commonly accompanied by music to enhance the narrative.");
}

else if (message.includes('what is a genre in film')) {
  speak("a genre in film is a category that defines a movie based on its narrative elements, themes, and stylistic approach. common film genres include action, comedy, drama, horror, science fiction, and romance. each genre has its own conventions and audience expectations.");
  window.alert("a genre in film is a category that defines a movie based on its narrative elements, themes, and stylistic approach. common film genres include action, comedy, drama, horror, science fiction, and romance. each genre has its own conventions and audience expectations.");
}

else if (message.includes('what is a screenplay')) {
  speak("a screenplay is a written work by screenwriters that serves as the script for a film or television show. it includes the dialogue, character actions, and detailed descriptions of scenes and settings. a screenplay provides the blueprint for the visual storytelling of the film.");
  window.alert("a screenplay is a written work by screenwriters that serves as the script for a film or television show. it includes the dialogue, character actions, and detailed descriptions of scenes and settings. a screenplay provides the blueprint for the visual storytelling of the film.");
}

else if (message.includes('what is an independent film')) {
  speak("an independent film, or indie film, is a movie produced outside the major film studio system. independent films are often characterized by lower budgets, creative freedom, and unique storytelling. they are typically funded by independent producers, small studios, or self-financing by the filmmakers.");
  window.alert("an independent film, or indie film, is a movie produced outside the major film studio system. independent films are often characterized by lower budgets, creative freedom, and unique storytelling. they are typically funded by independent producers, small studios, or self-financing by the filmmakers.");
}

else if (message.includes('what is film noir')) {
  speak("film noir is a cinematic term used primarily to describe stylish hollywood crime dramas, particularly those that emphasize cynical attitudes and motivations. the classic film noir period is generally regarded as stretching from the early 1940s to the late 1950s. it is characterized by its use of shadowy lighting, complex narratives, and morally ambiguous characters.");
  window.alert("film noir is a cinematic term used primarily to describe stylish hollywood crime dramas, particularly those that emphasize cynical attitudes and motivations. the classic film noir period is generally regarded as stretching from the early 1940s to the late 1950s. it is characterized by its use of shadowy lighting, complex narratives, and morally ambiguous characters.");
}

else if (message.includes('what is the french new wave')) {
  speak("the french new wave, or nouvelle vague, was a film movement that emerged in the late 1950s and 1960s in france. it was characterized by its experimental approach to editing, visual style, and narrative. filmmakers such as françois truffaut, jean-luc godard, and agnès varda were pioneers of this movement, which challenged traditional filmmaking conventions.");
  window.alert("the french new wave, or nouvelle vague, was a film movement that emerged in the late 1950s and 1960s in france. it was characterized by its experimental approach to editing, visual style, and narrative. filmmakers such as françois truffaut, jean-luc godard, and agnès varda were pioneers of this movement, which challenged traditional filmmaking conventions.");
}

else if (message.includes('what is a blockbuster film')) {
  speak("a blockbuster film is a high-budget, widely promoted movie that is expected to be very popular and commercially successful. these films often feature major stars, special effects, and large-scale action scenes. examples of blockbuster films include 'jaws,' 'star wars,' and 'the avengers.'");
  window.alert("a blockbuster film is a high-budget, widely promoted movie that is expected to be very popular and commercially successful. these films often feature major stars, special effects, and large-scale action scenes. examples of blockbuster films include 'jaws,' 'star wars,' and 'the avengers.'");
}

else if (message.includes('who is steven spielberg')) {
  speak("steven spielberg is an american film director, producer, and screenwriter, widely regarded as one of the most influential filmmakers in the history of cinema. he has directed numerous iconic films, including 'jaws,' 'e.t. the extra-terrestrial,' 'jurassic park,' 'schindler's list,' and 'saving private ryan.' spielberg's work spans a wide range of genres, and he has won multiple academy awards.");
  window.alert("steven spielberg is an american film director, producer, and screenwriter, widely regarded as one of the most influential filmmakers in the history of cinema. he has directed numerous iconic films, including 'jaws,' 'e.t. the extra-terrestrial,' 'jurassic park,' 'schindler's list,' and 'saving private ryan.' spielberg's work spans a wide range of genres, and he has won multiple academy awards.");
}

else if (message.includes('what is a subculture')) {
  speak("a subculture is a group of people within a larger culture who differentiate themselves from the larger culture to which they belong. they often have distinct values, norms, and lifestyles. examples include punk, goth, and hip-hop subcultures.");
  window.alert("a subculture is a group of people within a larger culture who differentiate themselves from the larger culture to which they belong. they often have distinct values, norms, and lifestyles. examples include punk, goth, and hip-hop subcultures.");
}

else if (message.includes('what is deviance')) {
  speak("deviance refers to behaviors or actions that violate societal norms or expectations. what is considered deviant varies between cultures and can include criminal activities as well as non-criminal behaviors that are seen as socially unacceptable.");
  window.alert("deviance refers to behaviors or actions that violate societal norms or expectations. what is considered deviant varies between cultures and can include criminal activities as well as non-criminal behaviors that are seen as socially unacceptable.");
}

else if (message.includes('what is a role')) {
  speak("a role is a set of expectations, behaviors, and norms associated with a particular social position or status. individuals play multiple roles in their daily lives, such as a student, parent, employee, or friend, each with specific responsibilities and expectations.");
  window.alert("a role is a set of expectations, behaviors, and norms associated with a particular social position or status. individuals play multiple roles in their daily lives, such as a student, parent, employee, or friend, each with specific responsibilities and expectations.");
}

else if (message.includes('what is social mobility')) {
  speak("social mobility is the ability of individuals or groups to move within a social hierarchy, which can be upward or downward. it is influenced by factors such as education, income, occupation, and social connections. high social mobility indicates a society where people have equal opportunities to improve their social standing.");
  window.alert("social mobility is the ability of individuals or groups to move within a social hierarchy, which can be upward or downward. it is influenced by factors such as education, income, occupation, and social connections. high social mobility indicates a society where people have equal opportunities to improve their social standing.");
}

else if (message.includes('what is a recession')) {
  speak("a recession is a period of temporary economic decline during which trade and industrial activity are reduced, generally identified by a fall in gdp in two successive quarters. recessions can lead to higher unemployment, decreased consumer spending, and financial instability.");
  window.alert("a recession is a period of temporary economic decline during which trade and industrial activity are reduced, generally identified by a fall in gdp in two successive quarters. recessions can lead to higher unemployment, decreased consumer spending, and financial instability.");
}

else if (message.includes('what is a monopoly')) {
  speak("a monopoly is a market structure where a single seller or producer controls the entire supply of a product or service, leaving no room for competition. monopolies can lead to higher prices and reduced innovation due to the lack of competition.");
  window.alert("a monopoly is a market structure where a single seller or producer controls the entire supply of a product or service, leaving no room for competition. monopolies can lead to higher prices and reduced innovation due to the lack of competition.");
}

else if (message.includes('what is fiscal policy')) {
  speak("fiscal policy refers to the use of government spending and taxation to influence the economy. by adjusting these levels, a government can target economic objectives such as controlling inflation, reducing unemployment, and stimulating economic growth.");
  window.alert("fiscal policy refers to the use of government spending and taxation to influence the economy. by adjusting these levels, a government can target economic objectives such as controlling inflation, reducing unemployment, and stimulating economic growth.");
}

else if (message.includes('what is monetary policy')) {
  speak("monetary policy is the process by which a central bank, such as the federal reserve in the united states, controls the supply of money and interest rates to achieve macroeconomic objectives like controlling inflation, consumption, growth, and liquidity.");
  window.alert("monetary policy is the process by which a central bank, such as the federal reserve in the united states, controls the supply of money and interest rates to achieve macroeconomic objectives like controlling inflation, consumption, growth, and liquidity.");
}

else if (message.includes('what is an exchange rate')) {
  speak("an exchange rate is the value of one currency for the purpose of conversion to another. it determines how much one currency is worth in terms of another and is important in international trade and finance. exchange rates can fluctuate based on economic factors, market speculation, and government policies.");
  window.alert("an exchange rate is the value of one currency for the purpose of conversion to another. it determines how much one currency is worth in terms of another and is important in international trade and finance. exchange rates can fluctuate based on economic factors, market speculation, and government policies.");
}

else if (message.includes('what is an oligarchy')) {
  speak("an oligarchy is a form of government in which power is held by a small group of people. these individuals may be distinguished by royalty, wealth, family ties, corporate, or military control. oligarchies can often lead to corruption and self-serving governance.");
  window.alert("an oligarchy is a form of government in which power is held by a small group of people. these individuals may be distinguished by royalty, wealth, family ties, corporate, or military control. oligarchies can often lead to corruption and self-serving governance.");
}

else if (message.includes('what is a theocracy')) {
  speak("a theocracy is a form of government in which religious leaders control the government, and state policies are either directly influenced by or based on religious principles. examples include iran and the vatican city.");
  window.alert("a theocracy is a form of government in which religious leaders control the government, and state policies are either directly influenced by or based on religious principles. examples include iran and the vatican city.");
}

else if (message.includes('what is diplomacy')) {
  speak("diplomacy is the practice of conducting negotiations and managing relations between countries. it involves diplomats, who represent their home country's interests abroad, working to resolve conflicts, form alliances, and promote international cooperation.");
  window.alert("diplomacy is the practice of conducting negotiations and managing relations between countries. it involves diplomats, who represent their home country's interests abroad, working to resolve conflicts, form alliances, and promote international cooperation.");
}

else if (message.includes('what is human rights')) {
  speak("human rights are the fundamental rights and freedoms that every person is entitled to, regardless of nationality, sex, ethnicity, religion, or any other status. these rights include civil, political, economic, social, and cultural rights, such as the right to life, freedom of speech, and education.");
  window.alert("human rights are the fundamental rights and freedoms that every person is entitled to, regardless of nationality, sex, ethnicity, religion, or any other status. these rights include civil, political, economic, social, and cultural rights, such as the right to life, freedom of speech, and education.");
}

else if (message.includes('what is a biome')) {
  speak("a biome is a large ecological area on the earth's surface with distinct climate, plants, and animals. examples of biomes include deserts, forests, grasslands, tundra, and aquatic environments. each biome has unique characteristics that support different forms of life.");
  window.alert("a biome is a large ecological area on the earth's surface with distinct climate, plants, and animals. examples of biomes include deserts, forests, grasslands, tundra, and aquatic environments. each biome has unique characteristics that support different forms of life.");
}

else if (message.includes('what are the himalayas')) {
  speak("the himalayas are a mountain range in south asia, separating the plains of the indian subcontinent from the tibetan plateau. they are home to some of the world's highest peaks, including mount everest. the himalayas play a crucial role in regulating the climate and providing water to the region.");
  window.alert("the himalayas are a mountain range in south asia, separating the plains of the indian subcontinent from the tibetan plateau. they are home to some of the world's highest peaks, including mount everest. the himalayas play a crucial role in regulating the climate and providing water to the region.");
}

else if (message.includes('what is a delta')) {
  speak("a delta is a landform created by the deposition of sediment carried by a river as it enters a slower-moving or stagnant body of water, such as an ocean, sea, or lake. deltas are typically characterized by their triangular shape and rich, fertile soil.");
  window.alert("a delta is a landform created by the deposition of sediment carried by a river as it enters a slower-moving or stagnant body of water, such as an ocean, sea, or lake. deltas are typically characterized by their triangular shape and rich, fertile soil.");
}

else if (message.includes('what is a fjord')) {
  speak("a fjord is a long, deep, narrow body of water that reaches far inland. fjords are often set in a u-shaped valley with steep walls of rock on either side, created by glacial activity. they are commonly found in norway, new zealand, chile, canada, and other regions with a history of glaciation.");
  window.alert("a fjord is a long, deep, narrow body of water that reaches far inland. fjords are often set in a u-shaped valley with steep walls of rock on either side, created by glacial activity. they are commonly found in norway, new zealand, chile, canada, and other regions with a history of glaciation.");
}

else if (message.includes('what was the american revolution')) {
  speak("the american revolution was a colonial revolt that took place between 1765 and 1783. the thirteen american colonies won independence from great britain, leading to the formation of the united states of america. the war was driven by colonial opposition to british taxes and a desire for self-governance.");
  window.alert("the american revolution was a colonial revolt that took place between 1765 and 1783. the thirteen american colonies won independence from great britain, leading to the formation of the united states of america. the war was driven by colonial opposition to british taxes and a desire for self-governance.");
}

else if (message.includes('who was julius caesar')) {
  speak("julius caesar was a roman general, statesman, and dictator. he played a critical role in the events that led to the demise of the roman republic and the rise of the roman empire. his reforms and military campaigns significantly shaped roman history.");
  window.alert("julius caesar was a roman general, statesman, and dictator. he played a critical role in the events that led to the demise of the roman republic and the rise of the roman empire. his reforms and military campaigns significantly shaped roman history.");
}

else if (message.includes('what was the french revolution')) {
  speak("the french revolution was a period of radical social and political upheaval in france from 1789 to 1799. it led to the overthrow of the monarchy, the rise of napoleon bonaparte, and significant changes in french society, including the abolition of feudalism and the spread of democratic ideals.");
  window.alert("the french revolution was a period of radical social and political upheaval in france from 1789 to 1799. it led to the overthrow of the monarchy, the rise of napoleon bonaparte, and significant changes in french society, including the abolition of feudalism and the spread of democratic ideals.");
}

else if (message.includes('what was the civil rights movement')) {
  speak("the civil rights movement was a decades-long struggle by african americans and their allies to end institutionalized racial discrimination, disenfranchisement, and segregation in the united states. the movement achieved significant legal and social progress, particularly in the 1950s and 1960s.");
  window.alert("the civil rights movement was a decades-long struggle by african americans and their allies to end institutionalized racial discrimination, disenfranchisement, and segregation in the united states. the movement achieved significant legal and social progress, particularly in the 1950s and 1960s.");
}

else if (message.includes('who was nelson mandela')) {
  speak("nelson mandela was a south african anti-apartheid revolutionary, political leader, and philanthropist who served as president of south africa from 1994 to 1999. he was the country's first black head of state and the first elected in a fully representative democratic election. he is celebrated for his role in ending apartheid and fostering reconciliation.");
  window.alert("nelson mandela was a south african anti-apartheid revolutionary, political leader, and philanthropist who served as president of south africa from 1994 to 1999. he was the country's first black head of state and the first elected in a fully representative democratic election. he is celebrated for his role in ending apartheid and fostering reconciliation.");
}

else if (message.includes('what is socialization')) {
  speak("socialization is the process through which individuals learn and internalize the values, beliefs, norms, and behaviors of their society. this process begins in childhood and continues throughout life, shaping how individuals interact with others and understand their social world.");
  window.alert("socialization is the process through which individuals learn and internalize the values, beliefs, norms, and behaviors of their society. this process begins in childhood and continues throughout life, shaping how individuals interact with others and understand their social world.");
}

else if (message.includes('what is a social institution')) {
  speak("a social institution is a complex, integrated set of social norms organized around the preservation of a basic societal value. examples include the family, education, religion, the economy, and government. these institutions structure the behavior of individuals and groups within society.");
  window.alert("a social institution is a complex, integrated set of social norms organized around the preservation of a basic societal value. examples include the family, education, religion, the economy, and government. these institutions structure the behavior of individuals and groups within society.");
}

else if (message.includes('what is a social norm')) {
  speak("a social norm is an expected standard of behavior in a society or group. norms are the unwritten rules that govern how individuals are supposed to act in various situations. they help maintain social order by guiding behavior and expectations.");
  window.alert("a social norm is an expected standard of behavior in a society or group. norms are the unwritten rules that govern how individuals are supposed to act in various situations. they help maintain social order by guiding behavior and expectations.");
}

else if (message.includes('what is social stratification')) {
  speak("social stratification is the hierarchical arrangement of individuals in a society based on factors like wealth, income, social status, occupation, and power. it leads to the division of society into different social classes, each with its own level of access to resources and opportunities.");
  window.alert("social stratification is the hierarchical arrangement of individuals in a society based on factors like wealth, income, social status, occupation, and power. it leads to the division of society into different social classes, each with its own level of access to resources and opportunities.");
}

else if (message.includes('what is a prime number')) {
  speak("A prime number is a natural number greater than 1 that cannot be formed by multiplying two smaller natural numbers. A prime number is only divisible by 1 and itself.");
  window.alert("A prime number is a natural number greater than 1 that cannot be formed by multiplying two smaller natural numbers. A prime number is only divisible by 1 and itself.");
}

else if (message.includes('what is the pythagorean theorem')) {
  speak("The Pythagorean Theorem states that in a right-angled triangle, the square of the length of the hypotenuse is equal to the sum of the squares of the lengths of the other two sides. This can be written as a² + b² = c².");
  window.alert("The Pythagorean Theorem states that in a right-angled triangle, the square of the length of the hypotenuse is equal to the sum of the squares of the lengths of the other two sides. This can be written as a² + b² = c².");
}

else if (message.includes('what is calculus')) {
  speak("Calculus is a branch of mathematics that studies continuous change. It has two main branches: differential calculus, which concerns the concept of a derivative, and integral calculus, which concerns the concept of an integral.");
  window.alert("Calculus is a branch of mathematics that studies continuous change. It has two main branches: differential calculus, which concerns the concept of a derivative, and integral calculus, which concerns the concept of an integral.");
}

else if (message.includes('what is pi')) {
  speak("Pi (π) is a mathematical constant representing the ratio of a circle's circumference to its diameter. It is approximately equal to 3.14159 and is an irrational number, meaning it cannot be exactly expressed as a simple fraction.");
  window.alert("Pi (π) is a mathematical constant representing the ratio of a circle's circumference to its diameter. It is approximately equal to 3.14159 and is an irrational number, meaning it cannot be exactly expressed as a simple fraction.");
}

else if (message.includes('what is a factorial')) {
  speak("A factorial, denoted by an exclamation mark (n!), is the product of all positive integers up to a given number n. For example, 5! = 5 × 4 × 3 × 2 × 1 = 120.");
  window.alert("A factorial, denoted by an exclamation mark (n!), is the product of all positive integers up to a given number n. For example, 5! = 5 × 4 × 3 × 2 × 1 = 120.");
}

else if (message.includes('what is algebra')) {
  speak("Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols. It is used to express and solve equations and to represent and analyze relationships between variables.");
  window.alert("Algebra is a branch of mathematics dealing with symbols and the rules for manipulating those symbols. It is used to express and solve equations and to represent and analyze relationships between variables.");
}

else if (message.includes('what is geometry')) {
  speak("Geometry is a branch of mathematics concerned with the properties and relations of points, lines, surfaces, and solids. It studies shapes, sizes, and the properties of space.");
  window.alert("Geometry is a branch of mathematics concerned with the properties and relations of points, lines, surfaces, and solids. It studies shapes, sizes, and the properties of space.");
}

else if (message.includes('what is trigonometry')) {
  speak("Trigonometry is a branch of mathematics that studies relationships between side lengths and angles of triangles. It involves functions like sine, cosine, and tangent to solve problems involving triangles.");
  window.alert("Trigonometry is a branch of mathematics that studies relationships between side lengths and angles of triangles. It involves functions like sine, cosine, and tangent to solve problems involving triangles.");
}

else if (message.includes('what is a logarithm')) {
  speak("A logarithm is the power to which a number must be raised to obtain another number. For example, in the equation 10^3 = 1000, the logarithm base 10 of 1000 is 3, written as log₁₀(1000) = 3.");
  window.alert("A logarithm is the power to which a number must be raised to obtain another number. For example, in the equation 10^3 = 1000, the logarithm base 10 of 1000 is 3, written as log₁₀(1000) = 3.");
}

else if (message.includes('what is a polynomial')) {
  speak("A polynomial is an algebraic expression consisting of variables and coefficients, involving the operations of addition, subtraction, multiplication, and non-negative integer exponents of variables. An example of a polynomial is 3x² + 2x - 5.");
  window.alert("A polynomial is an algebraic expression consisting of variables and coefficients, involving the operations of addition, subtraction, multiplication, and non-negative integer exponents of variables. An example of a polynomial is 3x² + 2x - 5.");
}

else if (message.includes('what is inflation')) {
  speak("Inflation is the rate at which the general level of prices for goods and services rises, eroding purchasing power. It is measured by the consumer price index (CPI) and can be caused by various factors, including increased production costs, higher demand, and monetary policies.");
  window.alert("Inflation is the rate at which the general level of prices for goods and services rises, eroding purchasing power. It is measured by the consumer price index (CPI) and can be caused by various factors, including increased production costs, higher demand, and monetary policies.");
}

else if (message.includes('what is gdp')) {
  speak("Gross Domestic Product (GDP) is the total value of all goods and services produced within a country over a specific period, usually a year. It is a key indicator of a country's economic performance and is used to compare the economic output of different countries.");
  window.alert("Gross Domestic Product (GDP) is the total value of all goods and services produced within a country over a specific period, usually a year. It is a key indicator of a country's economic performance and is used to compare the economic output of different countries.");
}

else if (message.includes('what is a market economy')) {
  speak("A market economy is an economic system in which economic decisions and the pricing of goods and services are guided by the interactions of citizens and businesses. There is minimal government intervention, and the forces of supply and demand determine production and consumption.");
  window.alert("A market economy is an economic system in which economic decisions and the pricing of goods and services are guided by the interactions of citizens and businesses. There is minimal government intervention, and the forces of supply and demand determine production and consumption.");
}

else if (message.includes('what is a mixed economy')) {
  speak("A mixed economy is a system that combines elements of both capitalism and socialism. It features a blend of private and public ownership, free markets, and government intervention. This allows for the benefits of both systems, such as economic efficiency and social welfare.");
  window.alert("A mixed economy is a system that combines elements of both capitalism and socialism. It features a blend of private and public ownership, free markets, and government intervention. This allows for the benefits of both systems, such as economic efficiency and social welfare.");
}

else if (message.includes('what is the united nations')) {
  speak("The United Nations (UN) is an international organization founded in 1945 after World War II to promote peace, security, and cooperation among countries. It has 193 member states and works on a wide range of issues, including conflict resolution, humanitarian aid, sustainable development, and human rights.");
  window.alert("The United Nations (UN) is an international organization founded in 1945 after World War II to promote peace, security, and cooperation among countries. It has 193 member states and works on a wide range of issues, including conflict resolution, humanitarian aid, sustainable development, and human rights.");
}

else if (message.includes('what is the separation of powers')) {
  speak("The separation of powers is a political doctrine that divides the responsibilities of government into distinct branches to prevent any one branch from gaining too much power. Typically, these branches are the executive, legislative, and judicial branches. Each branch has its own powers and responsibilities, and they check and balance each other.");
  window.alert("The separation of powers is a political doctrine that divides the responsibilities of government into distinct branches to prevent any one branch from gaining too much power. Typically, these branches are the executive, legislative, and judicial branches. Each branch has its own powers and responsibilities, and they check and balance each other.");
}

else if (message.includes('what is federalism')) {
  speak("Federalism is a system of government in which power is divided between a central authority and constituent political units, such as states or provinces. This allows for multiple levels of government to coexist and share control over the same geographic area and population.");
  window.alert("Federalism is a system of government in which power is divided between a central authority and constituent political units, such as states or provinces. This allows for multiple levels of government to coexist and share control over the same geographic area and population.");
}

else if (message.includes('what is the equator')) {
  speak("The equator is an imaginary line around the middle of the Earth, equidistant from the North Pole and the South Pole. It divides the Earth into the Northern Hemisphere and the Southern Hemisphere and is at 0 degrees latitude.");
  window.alert("The equator is an imaginary line around the middle of the Earth, equidistant from the North Pole and the South Pole. It divides the Earth into the Northern Hemisphere and the Southern Hemisphere and is at 0 degrees latitude.");
}

else if (message.includes('what is a continent')) {
  speak("A continent is one of Earth's large continuous landmasses. There are seven continents: Africa, Antarctica, Asia, Europe, North America, Australia (Oceania), and South America. Each continent has its own unique geography, culture, and ecosystems.");
  window.alert("A continent is one of Earth's large continuous landmasses. There are seven continents: Africa, Antarctica, Asia, Europe, North America, Australia (Oceania), and South America. Each continent has its own unique geography, culture, and ecosystems.");
}

else if (message.includes('what is a climate')) {
  speak("Climate refers to the long-term patterns of temperature, humidity, wind, and precipitation in an area. It is different from weather, which describes the short-term conditions of these elements. Climate can be categorized into different types, such as tropical, arid, temperate, and polar.");
  window.alert("Climate refers to the long-term patterns of temperature, humidity, wind, and precipitation in an area. It is different from weather, which describes the short-term conditions of these elements. Climate can be categorized into different types, such as tropical, arid, temperate, and polar.");
}

else if (message.includes('what is the longest river in the world')) {
  speak("The Nile River in Africa is traditionally considered the longest river in the world, stretching about 6,650 kilometers (4,130 miles). However, some sources argue that the Amazon River in South America is slightly longer, depending on the measurement criteria.");
  window.alert("The Nile River in Africa is traditionally considered the longest river in the world, stretching about 6,650 kilometers (4,130 miles). However, some sources argue that the Amazon River in South America is slightly longer, depending on the measurement criteria.");
}

else if (message.includes('what is a tectonic plate')) {
  speak("A tectonic plate is a massive slab of solid rock, made up of Earth's lithosphere (the crust and upper mantle). The Earth's surface is divided into several tectonic plates that float on the semi-fluid asthenosphere below. The movement of these plates shapes the Earth's surface and causes earthquakes, volcanic activity, and the formation of mountain ranges.");
  window.alert("A tectonic plate is a massive slab of solid rock, made up of Earth's lithosphere (the crust and upper mantle). The Earth's surface is divided into several tectonic plates that float on the semi-fluid asthenosphere below. The movement of these plates shapes the Earth's surface and causes earthquakes, volcanic activity, and the formation of mountain ranges.");
}

else if (message.includes('what was the industrial revolution')) {
  speak("The Industrial Revolution was a period of major industrialization that took place during the late 18th and early 19th centuries. It began in Britain and spread to other parts of the world. This era was characterized by the development of machinery, the rise of factories, and significant social and economic changes.");
  window.alert("The Industrial Revolution was a period of major industrialization that took place during the late 18th and early 19th centuries. It began in Britain and spread to other parts of the world. This era was characterized by the development of machinery, the rise of factories, and significant social and economic changes.");
}

else if (message.includes('what was the cold war')) {
  speak("The Cold War was a period of geopolitical tension between the Soviet Union and the United States and their respective allies from the end of World War II until the early 1990s. It was marked by political, military, and ideological rivalry but did not result in direct armed conflict between the superpowers.");
  window.alert("The Cold War was a period of geopolitical tension between the Soviet Union and the United States and their respective allies from the end of World War II until the early 1990s. It was marked by political, military, and ideological rivalry but did not result in direct armed conflict between the superpowers.");
}

else if (message.includes('who was mahatma gandhi')) {
  speak("Mahatma Gandhi was an Indian lawyer, anti-colonial nationalist, and political ethicist who led the campaign for India's independence from British rule. He is known for his philosophy of nonviolent resistance and civil disobedience, which inspired movements for civil rights and freedom worldwide.");
  window.alert("Mahatma Gandhi was an Indian lawyer, anti-colonial nationalist, and political ethicist who led the campaign for India's independence from British rule. He is known for his philosophy of nonviolent resistance and civil disobedience, which inspired movements for civil rights and freedom worldwide.");
}

else if (message.includes('what was the renaissance')) {
  speak("The Renaissance was a cultural movement that began in Italy in the 14th century and spread across Europe. It was characterized by a revival of interest in the classical art, literature, and learning of ancient Greece and Rome. The Renaissance led to significant developments in art, science, and thought.");
  window.alert("The Renaissance was a cultural movement that began in Italy in the 14th century and spread across Europe. It was characterized by a revival of interest in the classical art, literature, and learning of ancient Greece and Rome. The Renaissance led to significant developments in art, science, and thought.");
}

else if (message.includes('who is a creator of bhejrang va')) {
  speak("Mister Gouri Narayana created Bhejrang Virtual Assistant.");
  window.alert("Mister Gouri Narayana created Bhejrang Virtual Assistant.");
}

else if (message.includes('what is a resistor')) {
  speak("A resistor is an electrical component that limits or regulates the flow of electrical current in an electronic circuit. It is used to provide a specific amount of resistance to the flow of current.");
  window.alert("A resistor is an electrical component that limits or regulates the flow of electrical current in an electronic circuit. It is used to provide a specific amount of resistance to the flow of current.");
}

else if (message.includes('what is a capacitor')) {
  speak("A capacitor is a device that stores electrical energy in an electric field. It is used in various electronic circuits for purposes such as filtering, energy storage, and signal coupling.");
  window.alert("A capacitor is a device that stores electrical energy in an electric field. It is used in various electronic circuits for purposes such as filtering, energy storage, and signal coupling.");
}

else if (message.includes('what is an inductor')) {
  speak("An inductor is a passive electrical component that stores energy in a magnetic field when electrical current flows through it. It is commonly used in filtering applications and in power supplies.");
  window.alert("An inductor is a passive electrical component that stores energy in a magnetic field when electrical current flows through it. It is commonly used in filtering applications and in power supplies.");
}

else if (message.includes('what is a diode')) {
  speak("A diode is a semiconductor device that allows current to flow in one direction only. It is used in various applications, such as rectification, signal modulation, and voltage regulation.");
  window.alert("A diode is a semiconductor device that allows current to flow in one direction only. It is used in various applications, such as rectification, signal modulation, and voltage regulation.");
}

else if (message.includes('what is a microcontroller')) {
  speak("A microcontroller is a compact integrated circuit designed to govern a specific operation in an embedded system. It contains a processor, memory, and input/output peripherals on a single chip.");
  window.alert("A microcontroller is a compact integrated circuit designed to govern a specific operation in an embedded system. It contains a processor, memory, and input/output peripherals on a single chip.");
}

else if (message.includes('what is an oscillator')) {
  speak("An oscillator is an electronic circuit that produces a periodic, oscillating signal, usually a sine wave or a square wave. It is used in various applications, including clocks, radio transmitters, and signal generators.");
  window.alert("An oscillator is an electronic circuit that produces a periodic, oscillating signal, usually a sine wave or a square wave. It is used in various applications, including clocks, radio transmitters, and signal generators.");
}

else if (message.includes('what is signal processing')) {
  speak("Signal processing involves the analysis, interpretation, and manipulation of signals. Signals can be audio, video, sensor readings, or other types of data. It is used in a wide range of applications, including communications, image processing, and control systems.");
  window.alert("Signal processing involves the analysis, interpretation, and manipulation of signals. Signals can be audio, video, sensor readings, or other types of data. It is used in a wide range of applications, including communications, image processing, and control systems.");
}

else if (message.includes('what is embedded systems')) {
  speak("Embedded systems are specialized computing systems that perform dedicated functions or are designed for specific tasks. They are embedded as part of a larger device and are commonly used in applications such as automotive systems, medical devices, and consumer electronics.");
  window.alert("Embedded systems are specialized computing systems that perform dedicated functions or are designed for specific tasks. They are embedded as part of a larger device and are commonly used in applications such as automotive systems, medical devices, and consumer electronics.");
}

else if (message.includes('what is a transistor')) {
  speak("A transistor is a semiconductor device used to amplify or switch electronic signals and electrical power. It is a fundamental building block of modern electronic devices.");
  window.alert("A transistor is a semiconductor device used to amplify or switch electronic signals and electrical power. It is a fundamental building block of modern electronic devices.");
}
else if (message.includes('what is VLSI')) {
  speak("VLSI stands for Very Large Scale Integration, which refers to the process of creating integrated circuits by combining thousands or millions of transistors into a single chip. VLSI technology is used in the creation of microprocessors, memory chips, and other complex electronic circuits.");
  window.alert("VLSI stands for Very Large Scale Integration, which refers to the process of creating integrated circuits by combining thousands or millions of transistors into a single chip. VLSI technology is used in the creation of microprocessors, memory chips, and other complex electronic circuits.");
}

else if (message.includes('what is digital signal processing')) {
  speak("Digital Signal Processing (DSP) involves the use of digital methods to process signals, which are typically in the form of discrete time sequences. DSP is used in applications such as audio and speech processing, telecommunications, and image processing.");
  window.alert("Digital Signal Processing (DSP) involves the use of digital methods to process signals, which are typically in the form of discrete time sequences. DSP is used in applications such as audio and speech processing, telecommunications, and image processing.");
}

else if (message.includes('what is control systems')) {
  speak("Control systems are used to manage, command, direct, or regulate the behavior of other devices or systems using control loops. They are widely used in industrial automation, robotics, and aerospace applications.");
  window.alert("Control systems are used to manage, command, direct, or regulate the behavior of other devices or systems using control loops. They are widely used in industrial automation, robotics, and aerospace applications.");
}

else if (message.includes('what is electromagnetic theory')) {
  speak("Electromagnetic theory studies the behavior of electromagnetic fields, which are physical fields produced by electrically charged objects. It is the foundation for understanding how electromagnetic waves propagate and interact with matter.");
  window.alert("Electromagnetic theory studies the behavior of electromagnetic fields, which are physical fields produced by electrically charged objects. It is the foundation for understanding how electromagnetic waves propagate and interact with matter.");
}

else if (message.includes('what is a sensor')) {
  speak("A sensor is a device that detects and responds to changes in the environment. Sensors convert physical phenomena into measurable signals and are used in a variety of applications, including temperature measurement, motion detection, and environmental monitoring.");
  window.alert("A sensor is a device that detects and responds to changes in the environment. Sensors convert physical phenomena into measurable signals and are used in a variety of applications, including temperature measurement, motion detection, and environmental monitoring.");
}
else if (message.includes('what is a microprocessor')) {
  speak("A microprocessor is a computer processor that incorporates the functions of a central processing unit (CPU) on a single integrated circuit (IC). It is the brain of a computer system, executing instructions and performing calculations.");
  window.alert("A microprocessor is a computer processor that incorporates the functions of a central processing unit (CPU) on a single integrated circuit (IC). It is the brain of a computer system, executing instructions and performing calculations.");
}

else if (message.includes('what is a network')) {
  speak("A network is a collection of interconnected devices that can communicate with each other and share resources. Networks can be wired or wireless and are used to connect computers, servers, and other devices for data exchange and communication.");
  window.alert("A network is a collection of interconnected devices that can communicate with each other and share resources. Networks can be wired or wireless and are used to connect computers, servers, and other devices for data exchange and communication.");
}

else if (message.includes('what is artificial intelligence')) {
  speak("Artificial Intelligence, or AI, refers to the simulation of human intelligence in machines that are programmed to think and learn like humans. It encompasses various techniques such as machine learning, natural language processing, computer vision, and more.");
  window.alert("Artificial Intelligence, or AI, refers to the simulation of human intelligence in machines that are programmed to think and learn like humans. It encompasses various techniques such as machine learning, natural language processing, computer vision, and more.");
}

else if (message.includes('what is machine learning')) {
  speak("Machine learning is a subset of artificial intelligence that focuses on enabling machines to learn from data and improve their performance over time without being explicitly programmed. It involves algorithms that allow computers to learn patterns and make decisions based on data.");
  window.alert("Machine learning is a subset of artificial intelligence that focuses on enabling machines to learn from data and improve their performance over time without being explicitly programmed. It involves algorithms that allow computers to learn patterns and make decisions based on data.");
}

else if (message.includes('what is data science')) {
  speak("Data science is an interdisciplinary field that uses scientific methods, algorithms, and systems to extract knowledge and insights from structured and unstructured data. It combines aspects of statistics, machine learning, and computer science to analyze and interpret complex data sets.");
  window.alert("Data science is an interdisciplinary field that uses scientific methods, algorithms, and systems to extract knowledge and insights from structured and unstructured data. It combines aspects of statistics, machine learning, and computer science to analyze and interpret complex data sets.");
}

else if (message.includes('what is blockchain')) {
  speak("Blockchain is a distributed ledger technology that enables secure and transparent recording of transactions across a network of computers. It uses cryptographic techniques to ensure the integrity and immutability of data, making it suitable for various applications such as cryptocurrencies, supply chain management, and smart contracts.");
  window.alert("Blockchain is a distributed ledger technology that enables secure and transparent recording of transactions across a network of computers. It uses cryptographic techniques to ensure the integrity and immutability of data, making it suitable for various applications such as cryptocurrencies, supply chain management, and smart contracts.");
}
else if (message.includes('what is cloud computing')) {
  speak("Cloud computing is the delivery of computing services—including servers, storage, databases, networking, software, and more—over the internet ('the cloud'). It offers on-demand access to a shared pool of configurable computing resources, allowing organizations to scale resources as needed without investing in on-premises infrastructure.");
  window.alert("Cloud computing is the delivery of computing services—including servers, storage, databases, networking, software, and more—over the internet ('the cloud'). It offers on-demand access to a shared pool of configurable computing resources, allowing organizations to scale resources as needed without investing in on-premises infrastructure.");
}

else if (message.includes('what is quantum computing')) {
  speak("Quantum computing is a type of computing that harnesses the principles of quantum mechanics to process information. Unlike classical computers, which use bits as binary units of information (0 or 1), quantum computers use quantum bits or qubits, which can represent and process information in multiple states simultaneously. This enables quantum computers to perform certain types of calculations much faster than classical computers.");
  window.alert("Quantum computing is a type of computing that harnesses the principles of quantum mechanics to process information. Unlike classical computers, which use bits as binary units of information (0 or 1), quantum computers use quantum bits or qubits, which can represent and process information in multiple states simultaneously. This enables quantum computers to perform certain types of calculations much faster than classical computers.");
}

else if (message.includes('what is programming')) {
  speak("Programming is the process of creating instructions that a computer can follow to perform a specific task. It involves writing, testing, and maintaining code to achieve desired outcomes. Programming languages such as Python, Java, C++, and JavaScript are used to write programs.");
  window.alert("Programming is the process of creating instructions that a computer can follow to perform a specific task. It involves writing, testing, and maintaining code to achieve desired outcomes. Programming languages such as Python, Java, C++, and JavaScript are used to write programs.");
}

else if (message.includes('what is cyber security')) {
  speak("Cybersecurity is the practice of protecting computer systems, networks, and data from unauthorized access, cyberattacks, and data breaches. It involves implementing security measures, such as firewalls, encryption, and antivirus software, to prevent and mitigate cyber threats.");
  window.alert("Cybersecurity is the practice of protecting computer systems, networks, and data from unauthorized access, cyberattacks, and data breaches. It involves implementing security measures, such as firewalls, encryption, and antivirus software, to prevent and mitigate cyber threats.");
}

else if (message.includes('what is a printed circuit board')) {
  speak("A printed circuit board (PCB) is a board used for mounting and interconnecting electronic components. It consists of conductive tracks, pads, and other features etched from copper sheets laminated onto a non-conductive substrate.");
  window.alert("A printed circuit board (PCB) is a board used for mounting and interconnecting electronic components. It consists of conductive tracks, pads, and other features etched from copper sheets laminated onto a non-conductive substrate.");
}

else if (message.includes('what is analog electronics')) {
  speak("Analog electronics involves circuits and systems in which the signal can vary continuously over a range. Analog devices process analog signals, which are continuous signals that vary over time, such as sound or light intensity.");
  window.alert("Analog electronics involves circuits and systems in which the signal can vary continuously over a range. Analog devices process analog signals, which are continuous signals that vary over time, such as sound or light intensity.");
}

else if (message.includes('what is digital electronics')) {
  speak("Digital electronics deals with circuits and systems where the signal exists in one of two discrete states: high or low, representing binary 1 or 0. Digital systems are used in computers, digital communications, and many other applications.");
  window.alert("Digital electronics deals with circuits and systems where the signal exists in one of two discrete states: high or low, representing binary 1 or 0. Digital systems are used in computers, digital communications, and many other applications.");
}

else if (message.includes('what is a power supply')) {
  speak("A power supply is an electronic device that provides electric power to an electrical load. It converts electrical energy from a source, such as a wall outlet, into a usable form for electronic devices and systems.");
  window.alert("A power supply is an electronic device that provides electric power to an electrical load. It converts electrical energy from a source, such as a wall outlet, into a usable form for electronic devices and systems.");
}

else if (message.includes('what is a signal generator')) {
  speak("A signal generator is an electronic device that generates electrical signals with set characteristics, such as frequency, amplitude, and waveform. It is used for testing and troubleshooting electronic devices.");
  window.alert("A signal generator is an electronic device that generates electrical signals with set characteristics, such as frequency, amplitude, and waveform. It is used for testing and troubleshooting electronic devices.");
}

else if (message.includes('what is modulation')) {
  speak("Modulation is the process of varying one or more properties of a carrier signal, such as its amplitude, frequency, or phase, in order to transmit data. It is a fundamental technique in telecommunications and broadcasting.");
  window.alert("Modulation is the process of varying one or more properties of a carrier signal, such as its amplitude, frequency, or phase, in order to transmit data. It is a fundamental technique in telecommunications and broadcasting.");
}

else if (message.includes('what is a filter')) {
  speak("A filter is an electronic circuit that removes unwanted components or features from a signal. Filters can be used to eliminate noise, select certain frequencies, or shape the spectral content of signals.");
  window.alert("A filter is an electronic circuit that removes unwanted components or features from a signal. Filters can be used to eliminate noise, select certain frequencies, or shape the spectral content of signals.");
}

else if (message.includes('what is a communication system')) {
  speak("A communication system is a set of components and protocols that work together to transmit information from a sender to a receiver. It includes devices like transmitters, receivers, and communication channels, and methods such as modulation and encoding.");
  window.alert("A communication system is a set of components and protocols that work together to transmit information from a sender to a receiver. It includes devices like transmitters, receivers, and communication channels, and methods such as modulation and encoding.");
}

else if (message.includes('what is a semiconductor')) {
  speak("A semiconductor is a material that has electrical conductivity between a conductor and an insulator. Semiconductors are used in the manufacture of electronic components like diodes, transistors, and integrated circuits.");
  window.alert("A semiconductor is a material that has electrical conductivity between a conductor and an insulator. Semiconductors are used in the manufacture of electronic components like diodes, transistors, and integrated circuits.");
}

else if (message.includes('what is a relay')) {
  speak("A relay is an electrically operated switch that uses an electromagnet to mechanically operate a set of contacts. Relays are used to control a high-power circuit with a low-power signal, often providing isolation between control and power circuits.");
  window.alert("A relay is an electrically operated switch that uses an electromagnet to mechanically operate a set of contacts. Relays are used to control a high-power circuit with a low-power signal, often providing isolation between control and power circuits.");
}

else if (message.includes('what is an amplifier')) {
  speak("An amplifier is an electronic device that increases the power, voltage, or current of a signal. Amplifiers are used in audio equipment, wireless communications, and many other applications to boost signal strength.");
  window.alert("An amplifier is an electronic device that increases the power, voltage, or current of a signal. Amplifiers are used in audio equipment, wireless communications, and many other applications to boost signal strength.");
}

else if (message.includes('what is a transformer')) {
  speak("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It is used to increase or decrease voltage levels in power transmission and distribution.");
  window.alert("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It is used to increase or decrease voltage levels in power transmission and distribution.");
}

else if (message.includes('what is a smart thermostat')) {
  speak("A smart thermostat is a device used to control heating, ventilation, and air conditioning (HVAC) systems in homes and buildings. It allows users to remotely adjust temperature settings and create schedules using a smartphone app or voice commands. Smart thermostats can optimize energy usage, save costs, and improve comfort levels.");
  window.alert("A smart thermostat is a device used to control heating, ventilation, and air conditioning (HVAC) systems in homes and buildings. It allows users to remotely adjust temperature settings and create schedules using a smartphone app or voice commands. Smart thermostats can optimize energy usage, save costs, and improve comfort levels.");
}

else if (message.includes('what is a mechanical watch')) {
  speak("A mechanical watch is a timepiece that uses mechanical mechanisms to measure time, rather than electronic components. It typically consists of a mainspring, gears, and an escapement to regulate the movement of the hands. Mechanical watches are often prized for their craftsmanship, precision, and aesthetic appeal.");
  window.alert("A mechanical watch is a timepiece that uses mechanical mechanisms to measure time, rather than electronic components. It typically consists of a mainspring, gears, and an escapement to regulate the movement of the hands. Mechanical watches are often prized for their craftsmanship, precision, and aesthetic appeal.");
}

else if (message.includes('what is a quartz watch')) {
  speak("A quartz watch is a timepiece that uses a quartz crystal oscillator to keep time. It is powered by a battery and uses electronic circuits to regulate the movement of the hands. Quartz watches are known for their accuracy, reliability, and affordability, making them popular choices for everyday wear.");
  window.alert("A quartz watch is a timepiece that uses a quartz crystal oscillator to keep time. It is powered by a battery and uses electronic circuits to regulate the movement of the hands. Quartz watches are known for their accuracy, reliability, and affordability, making them popular choices for everyday wear.");
}

else if (message.includes('what is a smartwatch')) {
  speak("A smartwatch is a wearable device that offers features beyond timekeeping. It typically includes functions such as notifications, fitness tracking, heart rate monitoring, GPS navigation, and app integration. Smartwatches can connect to smartphones via Bluetooth for data synchronization and communication.");
  window.alert("A smartwatch is a wearable device that offers features beyond timekeeping. It typically includes functions such as notifications, fitness tracking, heart rate monitoring, GPS navigation, and app integration. Smartwatches can connect to smartphones via Bluetooth for data synchronization and communication.");
}

else if (message.includes('what is a diver\'s watch')) {
  speak("A diver's watch, also known as a diving watch or dive watch, is a timepiece designed for underwater diving. It typically features water resistance, a unidirectional rotating bezel for tracking elapsed time, luminous markers for visibility in low light conditions, and a sturdy construction to withstand pressure underwater.");
  window.alert("A diver's watch, also known as a diving watch or dive watch, is a timepiece designed for underwater diving. It typically features water resistance, a unidirectional rotating bezel for tracking elapsed time, luminous markers for visibility in low light conditions, and a sturdy construction to withstand pressure underwater.");
}

else if (message.includes('what is a chronograph watch')) {
  speak("A chronograph watch is a timepiece with additional stopwatch functionality. It typically includes sub-dials or registers for measuring elapsed time in hours, minutes, and seconds, in addition to the regular timekeeping function. Chronograph watches are popular among athletes, pilots, and enthusiasts for timing events and activities.");
  window.alert("A chronograph watch is a timepiece with additional stopwatch functionality. It typically includes sub-dials or registers for measuring elapsed time in hours, minutes, and seconds, in addition to the regular timekeeping function. Chronograph watches are popular among athletes, pilots, and enthusiasts for timing events and activities.");
}

else if (message.includes('what is a portable charger')) {
  speak("A portable charger, also known as a power bank or external battery pack, is a portable device used to recharge electronic devices like smartphones, tablets, and laptops on the go. It contains a rechargeable battery and one or more USB ports for connecting devices and charging them using stored electrical energy.");
  window.alert("A portable charger, also known as a power bank or external battery pack, is a portable device used to recharge electronic devices like smartphones, tablets, and laptops on the go. It contains a rechargeable battery and one or more USB ports for connecting devices and charging them using stored electrical energy.");
}

else if (message.includes('what is a streaming media player')) {
  speak("A streaming media player is a device that connects to a television or display and allows users to stream digital media content from the internet or a local network. It typically supports popular streaming services like Netflix, Hulu, Amazon Prime Video, and YouTube. Streaming media players often use platforms like Roku, Amazon Fire TV, or Google Chromecast.");
  window.alert("A streaming media player is a device that connects to a television or display and allows users to stream digital media content from the internet or a local network. It typically supports popular streaming services like Netflix, Hulu, Amazon Prime Video, and YouTube. Streaming media players often use platforms like Roku, Amazon Fire TV, or Google Chromecast.");
}

else if (message.includes('what is a bluetooth speaker')) {
  speak("A Bluetooth speaker is a wireless speaker that connects to audio sources like smartphones, tablets, or computers via Bluetooth technology. It allows users to stream music, podcasts, or other audio content wirelessly from their devices to the speaker. Bluetooth speakers come in various sizes, shapes, and designs for indoor and outdoor use.");
  window.alert("A Bluetooth speaker is a wireless speaker that connects to audio sources like smartphones, tablets, or computers via Bluetooth technology. It allows users to stream music, podcasts, or other audio content wirelessly from their devices to the speaker. Bluetooth speakers come in various sizes, shapes, and designs for indoor and outdoor use.");
}
else if (message.includes('what is a smartphone')) {
  speak("A smartphone is a mobile phone that offers advanced features beyond traditional voice calling and text messaging. Smartphones typically include internet connectivity, touchscreen interfaces, cameras, and access to various applications (apps) for productivity, entertainment, and communication.");
  window.alert("A smartphone is a mobile phone that offers advanced features beyond traditional voice calling and text messaging. Smartphones typically include internet connectivity, touchscreen interfaces, cameras, and access to various applications (apps) for productivity, entertainment, and communication.");
}

else if (message.includes('what is an iPhone')) {
  speak("An iPhone is a line of smartphones designed and marketed by Apple Inc. It runs on Apple's iOS operating system and offers a range of features including a touchscreen interface, access to the App Store for downloading apps, iCloud for storage and synchronization, and integration with other Apple devices and services.");
  window.alert("An iPhone is a line of smartphones designed and marketed by Apple Inc. It runs on Apple's iOS operating system and offers a range of features including a touchscreen interface, access to the App Store for downloading apps, iCloud for storage and synchronization, and integration with other Apple devices and services.");
}

else if (message.includes('what is an Android phone')) {
  speak("An Android phone is a smartphone that runs on the Android operating system developed by Google. Android phones come in various brands and models, offering features such as customizable home screens, access to the Google Play Store for apps, Google Assistant for voice commands, and integration with Google services.");
  window.alert("An Android phone is a smartphone that runs on the Android operating system developed by Google. Android phones come in various brands and models, offering features such as customizable home screens, access to the Google Play Store for apps, Google Assistant for voice commands, and integration with Google services.");
}

else if (message.includes('what is a feature phone')) {
  speak("A feature phone, also known as a basic phone or a dumb phone, is a mobile phone that offers limited functionality compared to smartphones. Feature phones typically focus on voice calling and text messaging, with basic features such as a numeric keypad, small screen, and basic camera.");
  window.alert("A feature phone, also known as a basic phone or a dumb phone, is a mobile phone that offers limited functionality compared to smartphones. Feature phones typically focus on voice calling and text messaging, with basic features such as a numeric keypad, small screen, and basic camera.");
}

else if (message.includes('what is a flip phone')) {
  speak("A flip phone is a type of mobile phone with a hinged cover that can be flipped open and closed. When closed, the cover protects the keypad and screen, and when opened, it reveals the keypad and screen for use. Flip phones were popular before the widespread adoption of smartphones and are still used by some people for their simplicity and durability.");
  window.alert("A flip phone is a type of mobile phone with a hinged cover that can be flipped open and closed. When closed, the cover protects the keypad and screen, and when opened, it reveals the keypad and screen for use. Flip phones were popular before the widespread adoption of smartphones and are still used by some people for their simplicity and durability.");
}

else if (message.includes('what is a fitness smartwatch')) {
  speak("A fitness smartwatch is a wearable device designed specifically for tracking fitness and health-related metrics. It typically includes features like activity tracking, heart rate monitoring, sleep tracking, GPS for distance tracking, and workout tracking. Fitness smartwatches may also offer smartphone notifications and music playback.");
  window.alert("A fitness smartwatch is a wearable device designed specifically for tracking fitness and health-related metrics. It typically includes features like activity tracking, heart rate monitoring, sleep tracking, GPS for distance tracking, and workout tracking. Fitness smartwatches may also offer smartphone notifications and music playback.");
}

else if (message.includes('what is Ohm\'s Law')) {
  speak("Ohm's Law is a fundamental principle in electronics and electrical engineering that states the relationship between voltage, current, and resistance. It is expressed as V = IR, where V is voltage, I is current, and R is resistance.");
  window.alert("Ohm's Law is a fundamental principle in electronics and electrical engineering that states the relationship between voltage, current, and resistance. It is expressed as V = IR, where V is voltage, I is current, and R is resistance.");
}

else if (message.includes('what is Kirchhoff\'s Law')) {
  speak("Kirchhoff's Laws consist of two rules for electrical circuits: Kirchhoff's Current Law (KCL) states that the total current entering a junction equals the total current leaving the junction, and Kirchhoff's Voltage Law (KVL) states that the total voltage around a closed loop equals zero.");
  window.alert("Kirchhoff's Laws consist of two rules for electrical circuits: Kirchhoff's Current Law (KCL) states that the total current entering a junction equals the total current leaving the junction, and Kirchhoff's Voltage Law (KVL) states that the total voltage around a closed loop equals zero.");
}

else if (message.includes('what is a logic gate')) {
  speak("A logic gate is a basic building block of digital circuits that performs a logical operation on one or more binary inputs to produce a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR.");
  window.alert("A logic gate is a basic building block of digital circuits that performs a logical operation on one or more binary inputs to produce a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR.");
}
else if (message.includes('what is a microprocessor architecture')) {
  speak("Microprocessor architecture refers to the design and organization of the components of a microprocessor, including its instruction set, data paths, control unit, and memory organization. Different architectures are optimized for various types of tasks and performance requirements.");
  window.alert("Microprocessor architecture refers to the design and organization of the components of a microprocessor, including its instruction set, data paths, control unit, and memory organization. Different architectures are optimized for various types of tasks and performance requirements.");
}

else if (message.includes('what is signal integrity')) {
  speak("Signal integrity refers to the quality and reliability of an electrical signal as it travels through a circuit. It involves maintaining the integrity of the signal to prevent data loss, distortion, and timing issues in high-speed digital circuits.");
  window.alert("Signal integrity refers to the quality and reliability of an electrical signal as it travels through a circuit. It involves maintaining the integrity of the signal to prevent data loss, distortion, and timing issues in high-speed digital circuits.");
}

else if (message.includes('what is FPGA')) {
  speak("An FPGA, or Field-Programmable Gate Array, is a type of integrated circuit that can be programmed by the user after manufacturing. FPGAs are used in a variety of applications for custom hardware implementations and can be reconfigured as needed.");
  window.alert("An FPGA, or Field-Programmable Gate Array, is a type of integrated circuit that can be programmed by the user after manufacturing. FPGAs are used in a variety of applications for custom hardware implementations and can be reconfigured as needed.");
}

else if (message.includes('what is a communication protocol')) {
  speak("A communication protocol is a set of rules and conventions that allows devices to communicate with each other. Protocols define the formats and procedures for data exchange and are essential for ensuring reliable and accurate communication in networks.");
  window.alert("A communication protocol is a set of rules and conventions that allows devices to communicate with each other. Protocols define the formats and procedures for data exchange and are essential for ensuring reliable and accurate communication in networks.");
}

else if (message.includes('what is an ADC')) {
  speak("An ADC, or Analog-to-Digital Converter, is a device that converts an analog signal into a digital signal. ADCs are used in various applications to enable digital systems to process real-world analog inputs, such as sound or temperature.");
  window.alert("An ADC, or Analog-to-Digital Converter, is a device that converts an analog signal into a digital signal. ADCs are used in various applications to enable digital systems to process real-world analog inputs, such as sound or temperature.");
}

else if (message.includes('what is robotics')) {
  speak("Robotics is a branch of engineering and science that deals with the design, construction, operation, and use of robots. Robots are programmable machines that can carry out tasks autonomously or semi-autonomously. They are used in various fields, including manufacturing, healthcare, exploration, and entertainment.");
  window.alert("Robotics is a branch of engineering and science that deals with the design, construction, operation, and use of robots. Robots are programmable machines that can carry out tasks autonomously or semi-autonomously. They are used in various fields, including manufacturing, healthcare, exploration, and entertainment.");
}

else if (message.includes('what is virtual reality')) {
  speak("Virtual reality (VR) is a computer-generated simulation of an environment that immerses users in a virtual world. It typically involves the use of VR headsets or goggles to experience and interact with the virtual environment, which can simulate real-world scenarios or entirely fictional worlds.");
  window.alert("Virtual reality (VR) is a computer-generated simulation of an environment that immerses users in a virtual world. It typically involves the use of VR headsets or goggles to experience and interact with the virtual environment, which can simulate real-world scenarios or entirely fictional worlds.");
}
else if (message.includes('what is augmented reality')) {
  speak("Augmented reality (AR) is a technology that overlays digital information, such as images, videos, or 3D models, onto the real-world environment. AR enhances the user's perception of reality by blending virtual elements with the physical world, typically through the use of AR-enabled devices such as smartphones or smart glasses.");
  window.alert("Augmented reality (AR) is a technology that overlays digital information, such as images, videos, or 3D models, onto the real-world environment. AR enhances the user's perception of reality by blending virtual elements with the physical world, typically through the use of AR-enabled devices such as smartphones or smart glasses.");
}

else if (message.includes('what is internet of things')) {
  speak("The Internet of Things (IoT) refers to the network of interconnected devices, sensors, and objects that collect and exchange data over the internet. IoT enables devices to communicate, share information, and perform automated tasks, leading to improved efficiency, convenience, and functionality in various domains such as smart homes, healthcare, transportation, and agriculture.");
  window.alert("The Internet of Things (IoT) refers to the network of interconnected devices, sensors, and objects that collect and exchange data over the internet. IoT enables devices to communicate, share information, and perform automated tasks, leading to improved efficiency, convenience, and functionality in various domains such as smart homes, healthcare, transportation, and agriculture.");
}

else if (message.includes('what is big data')) {
  speak("Big data refers to large volumes of structured, semi-structured, or unstructured data that inundates organizations on a daily basis. It encompasses data sets that are too large or complex for traditional data processing applications to handle efficiently. Big data technologies and analytics enable organizations to extract valuable insights, trends, and patterns from massive data sets.");
  window.alert("Big data refers to large volumes of structured, semi-structured, or unstructured data that inundates organizations on a daily basis. It encompasses data sets that are too large or complex for traditional data processing applications to handle efficiently. Big data technologies and analytics enable organizations to extract valuable insights, trends, and patterns from massive data sets.");
}

else if (message.includes('what is user experience design')) {
  speak("User experience (UX) design is the process of creating products and services that provide meaningful and relevant experiences to users. It involves understanding users' needs and behaviors, conducting research, designing interfaces and interactions, and testing prototypes to ensure usability and satisfaction.");
  window.alert("User experience (UX) design is the process of creating products and services that provide meaningful and relevant experiences to users. It involves understanding users' needs and behaviors, conducting research, designing interfaces and interactions, and testing prototypes to ensure usability and satisfaction.");
}

else if (message.includes('what is user interface design')) {
  speak("User interface (UI) design focuses on the visual and interactive elements of a product or service, such as buttons, menus, and navigation. It involves creating intuitive and visually appealing interfaces that facilitate user interaction and engagement. UI design plays a crucial role in shaping the overall user experience.");
  window.alert("User interface (UI) design focuses on the visual and interactive elements of a product or service, such as buttons, menus, and navigation. It involves creating intuitive and visually appealing interfaces that facilitate user interaction and engagement. UI design plays a crucial role in shaping the overall user experience.");
}

else if (message.includes('what is human-computer interaction')) {
  speak("Human-computer interaction (HCI) is the study of how people interact with computers and other technological devices. It encompasses the design, evaluation, and implementation of user interfaces, interaction techniques, and user-centered systems. HCI aims to improve the usability, accessibility, and effectiveness of computer systems for human users.");
  window.alert("Human-computer interaction (HCI) is the study of how people interact with computers and other technological devices. It encompasses the design, evaluation, and implementation of user interfaces, interaction techniques, and user-centered systems. HCI aims to improve the usability, accessibility, and effectiveness of computer systems for human users.");
}

else if (message.includes('what is information technology')) {
  speak("Information technology (IT) refers to the use of computers, software, networks, and other digital technologies to store, process, retrieve, transmit, and protect information. IT encompasses a wide range of technologies and applications, including computer hardware, software development, networking, cybersecurity, and data management.");
  window.alert("Information technology (IT) refers to the use of computers, software, networks, and other digital technologies to store, process, retrieve, transmit, and protect information. IT encompasses a wide range of technologies and applications, including computer hardware, software development, networking, cybersecurity, and data management.");
}

else if (message.includes('what is agile methodology')) {
  speak("Agile methodology is an iterative approach to software development that emphasizes flexibility, collaboration, and customer feedback. It advocates for incremental and iterative development, allowing teams to adapt to changing requirements and deliver high-quality software products more efficiently.");
  window.alert("Agile methodology is an iterative approach to software development that emphasizes flexibility, collaboration, and customer feedback. It advocates for incremental and iterative development, allowing teams to adapt to changing requirements and deliver high-quality software products more efficiently.");
}
else if (message.includes('what is waterfall model')) {
  speak("The waterfall model is a sequential software development process that divides the project into distinct phases, such as requirements analysis, design, implementation, testing, and maintenance. Each phase must be completed before proceeding to the next, making it less flexible than agile methodologies.");
}
else if (message.includes('what is devops')) {
  speak("DevOps is a set of practices that combines software development (Dev) and IT operations (Ops) to shorten the software development life cycle and deliver applications more rapidly and reliably. It involves collaboration, automation, and continuous integration and deployment to streamline the development, testing, and deployment processes.");
}
else if (message.includes('what is version control')) {
  speak("Version control, also known as source control or revision control, is the management of changes to documents, computer programs, large web sites, and other collections of information. It tracks and manages changes to source code over time, allowing developers to collaborate more effectively, maintain a history of changes, and revert to previous versions if necessary.");
}
else if (message.includes('what is natural language processing')) {
  speak("Natural Language Processing (NLP) is a subfield of artificial intelligence that focuses on the interaction between computers and humans through natural language. It enables computers to understand, interpret, and generate human language, allowing for tasks such as language translation, sentiment analysis, and chatbot interactions.");
}
else if (message.includes('what is deep learning')) {
  speak("Deep learning is a subset of machine learning that uses neural networks with multiple layers to learn from large amounts of data. It enables computers to learn hierarchical representations of data, leading to improved performance on tasks such as image recognition, speech recognition, and natural language processing.");
}
else if (message.includes('what is neural network')) {
  speak("A neural network is a computational model inspired by the structure and function of the human brain. It consists of interconnected nodes, called neurons, organized into layers. Neural networks can learn complex patterns from data and make predictions or decisions based on input information.");
}
else if (message.includes('what is reinforcement learning')) {
  speak("Reinforcement learning is a type of machine learning that focuses on training agents to make sequential decisions in an environment to maximize rewards. It involves learning through trial and error, where the agent receives feedback in the form of rewards or penalties based on its actions.");
}
else if (message.includes('what is computer vision')) {
  speak("Computer vision is a field of artificial intelligence that enables computers to interpret and understand the visual world. It involves tasks such as image recognition, object detection, and scene understanding, allowing computers to analyze and extract information from digital images or videos.");
}
else if (message.includes('what is image processing')) {
  speak("Image processing is a technique of performing operations on an image to enhance or extract useful information. It involves techniques such as filtering, edge detection, segmentation, and image compression, allowing for tasks such as image enhancement, feature extraction, and pattern recognition.");
  window.alert("Image processing is a technique of performing operations on an image to enhance or extract useful information. It involves techniques such as filtering, edge detection, segmentation, and image compression, allowing for tasks such as image enhancement, feature extraction, and pattern recognition.");
}

else if (message.includes('what is data mining')) {
  speak("Data mining is the process of discovering patterns, trends, and insights from large datasets. It involves various techniques such as clustering, classification, regression, and association rule mining, allowing organizations to extract valuable knowledge from data and make informed decisions.");
  window.alert("Data mining is the process of discovering patterns, trends, and insights from large datasets. It involves various techniques such as clustering, classification, regression, and association rule mining, allowing organizations to extract valuable knowledge from data and make informed decisions.");
}

else if (message.includes('what is computer graphics')) {
  speak("Computer graphics is a field of computer science that deals with generating and manipulating visual content using computers. It encompasses tasks such as rendering, modeling, animation, and visualization, enabling the creation of images, videos, and interactive simulations.");
  window.alert("Computer graphics is a field of computer science that deals with generating and manipulating visual content using computers. It encompasses tasks such as rendering, modeling, animation, and visualization, enabling the creation of images, videos, and interactive simulations.");
}

else if (message.includes('what is 3D printing')) {
  speak("3D printing, also known as additive manufacturing, is a process of creating three-dimensional objects layer by layer from digital models. It involves the deposition of material, such as plastic, metal, or ceramics, to build objects with complex geometries. 3D printing has applications in prototyping, manufacturing, healthcare, and education.");
  window.alert("3D printing, also known as additive manufacturing, is a process of creating three-dimensional objects layer by layer from digital models. It involves the deposition of material, such as plastic, metal, or ceramics, to build objects with complex geometries. 3D printing has applications in prototyping, manufacturing, healthcare, and education.");
}

else if (message.includes('what is internet')) {
  speak("The internet is a global network of interconnected computers and devices that use the Internet Protocol Suite (TCP/IP) to communicate with each other. It enables the exchange of data, information, and resources across geographical boundaries, connecting billions of users worldwide.");
  window.alert("The internet is a global network of interconnected computers and devices that use the Internet Protocol Suite (TCP/IP) to communicate with each other. It enables the exchange of data, information, and resources across geographical boundaries, connecting billions of users worldwide.");
}

else if (message.includes('what is first law of motion')) {
  speak("Newton's first law of motion, also known as the law of inertia, states that an object will remain at rest or in uniform motion in a straight line unless acted upon by an external force. This means that a body will not change its state of motion unless a force causes it to do so.");
  window.alert("Newton's first law of motion, also known as the law of inertia, states that an object will remain at rest or in uniform motion in a straight line unless acted upon by an external force. This means that a body will not change its state of motion unless a force causes it to do so.");
}

else if (message.includes('what is second law of motion')) {
  speak("Newton's second law of motion states that the force acting on an object is equal to the mass of that object times its acceleration (F = ma). This law explains how the velocity of an object changes when it is subjected to an external force.");
  window.alert("Newton's second law of motion states that the force acting on an object is equal to the mass of that object times its acceleration (F = ma). This law explains how the velocity of an object changes when it is subjected to an external force.");
}

else if (message.includes('what is third law of motion')) {
  speak("Newton's third law of motion states that for every action, there is an equal and opposite reaction. This means that forces always occur in pairs; when one body exerts a force on another body, the second body exerts an equal and opposite force on the first.");
  window.alert("Newton's third law of motion states that for every action, there is an equal and opposite reaction. This means that forces always occur in pairs; when one body exerts a force on another body, the second body exerts an equal and opposite force on the first.");
}

else if (message.includes('what is the law of universal gravitation')) {
  speak("Newton's law of universal gravitation states that every particle in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. The formula is F = G * (m1 * m2) / r^2, where F is the gravitational force, G is the gravitational constant, m1 and m2 are the masses of the particles, and r is the distance between them.");
  window.alert("Newton's law of universal gravitation states that every particle in the universe attracts every other particle with a force that is directly proportional to the product of their masses and inversely proportional to the square of the distance between their centers. The formula is F = G * (m1 * m2) / r^2, where F is the gravitational force, G is the gravitational constant, m1 and m2 are the masses of the particles, and r is the distance between them.");
}
else if (message.includes('what is the theory of relativity')) {
  speak("Albert Einstein's theory of relativity is a fundamental theory in physics that describes the relationship between space and time. It consists of two parts: special relativity and general relativity. Special relativity, introduced in 1905, deals with objects moving at constant speeds, particularly near the speed of light, and introduces the famous equation E = mc^2. General relativity, introduced in 1915, extends the theory to include gravity as a curvature of spacetime caused by mass and energy.");
  window.alert("Albert Einstein's theory of relativity is a fundamental theory in physics that describes the relationship between space and time. It consists of two parts: special relativity and general relativity. Special relativity, introduced in 1905, deals with objects moving at constant speeds, particularly near the speed of light, and introduces the famous equation E = mc^2. General relativity, introduced in 1915, extends the theory to include gravity as a curvature of spacetime caused by mass and energy.");
}

else if (message.includes('what is the Heisenberg uncertainty principle')) {
  speak("The Heisenberg uncertainty principle is a fundamental concept in quantum mechanics that states that it is impossible to simultaneously know both the exact position and exact momentum of a particle. The more precisely one property is measured, the less precisely the other can be known. This principle highlights the inherent limitations in our ability to measure and predict the behavior of quantum systems.");
  window.alert("The Heisenberg uncertainty principle is a fundamental concept in quantum mechanics that states that it is impossible to simultaneously know both the exact position and exact momentum of a particle. The more precisely one property is measured, the less precisely the other can be known. This principle highlights the inherent limitations in our ability to measure and predict the behavior of quantum systems.");
}

else if (message.includes('what is Schrödinger cat')) {
  speak("Schrödinger's cat is a thought experiment proposed by physicist Erwin Schrödinger to illustrate the strange and counterintuitive nature of quantum mechanics. In the experiment, a cat is placed in a sealed box with a radioactive atom, a Geiger counter, a vial of poison, and a hammer. If the Geiger counter detects radiation, the hammer breaks the vial, releasing the poison and killing the cat. According to quantum mechanics, until the box is opened and observed, the cat is simultaneously both alive and dead, demonstrating the concept of superposition.");
  window.alert("Schrödinger's cat is a thought experiment proposed by physicist Erwin Schrödinger to illustrate the strange and counterintuitive nature of quantum mechanics. In the experiment, a cat is placed in a sealed box with a radioactive atom, a Geiger counter, a vial of poison, and a hammer. If the Geiger counter detects radiation, the hammer breaks the vial, releasing the poison and killing the cat. According to quantum mechanics, until the box is opened and observed, the cat is simultaneously both alive and dead, demonstrating the concept of superposition.");
}

else if (message.includes('what is the photoelectric effect')) {
  speak("The photoelectric effect is the phenomenon in which electrons are emitted from the surface of a material when it is exposed to light of sufficient energy. This effect was explained by Albert Einstein in 1905, who proposed that light consists of discrete packets of energy called photons. The energy of the photons must be greater than the work function of the material for electrons to be emitted. The photoelectric effect provided key evidence for the quantum nature of light and earned Einstein the Nobel Prize in Physics in 1921.");
  window.alert("The photoelectric effect is the phenomenon in which electrons are emitted from the surface of a material when it is exposed to light of sufficient energy. This effect was explained by Albert Einstein in 1905, who proposed that light consists of discrete packets of energy called photons. The energy of the photons must be greater than the work function of the material for electrons to be emitted. The photoelectric effect provided key evidence for the quantum nature of light and earned Einstein the Nobel Prize in Physics in 1921.");
}

else if (message.includes('what is quantum entanglement')) {
  speak("Quantum entanglement is a phenomenon in quantum mechanics where two or more particles become interconnected in such a way that the state of one particle is directly related to the state of the other, no matter how far apart they are. This means that a change in the state of one entangled particle will instantly affect the state of the other, even if they are separated by large distances. Quantum entanglement challenges our classical understanding of locality and has important implications for quantum computing and communication.");
  window.alert("Quantum entanglement is a phenomenon in quantum mechanics where two or more particles become interconnected in such a way that the state of one particle is directly related to the state of the other, no matter how far apart they are. This means that a change in the state of one entangled particle will instantly affect the state of the other, even if they are separated by large distances. Quantum entanglement challenges our classical understanding of locality and has important implications for quantum computing and communication.");
}

else if (message.includes('what is the Doppler effect')) {
  speak("The Doppler effect is the change in frequency or wavelength of a wave in relation to an observer who is moving relative to the wave source. It is commonly observed in sound waves when a moving object, such as an ambulance with a siren, approaches and then passes an observer. As the object approaches, the sound waves are compressed, leading to a higher pitch, and as it moves away, the waves are stretched, resulting in a lower pitch. The Doppler effect also applies to light waves and is used in astronomy to measure the velocity of distant stars and galaxies.");
  window.alert("The Doppler effect is the change in frequency or wavelength of a wave in relation to an observer who is moving relative to the wave source. It is commonly observed in sound waves when a moving object, such as an ambulance with a siren, approaches and then passes an observer. As the object approaches, the sound waves are compressed, leading to a higher pitch, and as it moves away, the waves are stretched, resulting in a lower pitch. The Doppler effect also applies to light waves and is used in astronomy to measure the velocity of distant stars and galaxies.");
}

else if (message.includes('what is a black hole')) {
  speak("A black hole is a region of space where the gravitational field is so strong that nothing, not even light, can escape from it. Black holes are formed when massive stars collapse under their own gravity at the end of their life cycles. The boundary surrounding a black hole is called the event horizon, beyond which information and matter cannot return. Black holes can be detected by their interaction with nearby matter and the radiation emitted as matter is accelerated and heated while falling into them.");
  window.alert("A black hole is a region of space where the gravitational field is so strong that nothing, not even light, can escape from it. Black holes are formed when massive stars collapse under their own gravity at the end of their life cycles. The boundary surrounding a black hole is called the event horizon, beyond which information and matter cannot return. Black holes can be detected by their interaction with nearby matter and the radiation emitted as matter is accelerated and heated while falling into them.");
}

else if (message.includes('what is dark matter')) {
  speak("Dark matter is a form of matter that does not emit, absorb, or reflect light, making it invisible to current electromagnetic observations. It is believed to make up about 27% of the universe's total mass and energy. The presence of dark matter is inferred from its gravitational effects on visible matter, such as the rotation of galaxies and the bending of light from distant objects. Understanding dark matter is one of the major challenges in modern astrophysics and cosmology.");
  window.alert("Dark matter is a form of matter that does not emit, absorb, or reflect light, making it invisible to current electromagnetic observations. It is believed to make up about 27% of the universe's total mass and energy. The presence of dark matter is inferred from its gravitational effects on visible matter, such as the rotation of galaxies and the bending of light from distant objects. Understanding dark matter is one of the major challenges in modern astrophysics and cosmology.");
}
else if (message.includes('what is dark energy')) {
  speak("Dark energy is a mysterious form of energy that is hypothesized to be responsible for the observed acceleration of the expansion of the universe. It is believed to make up about 68% of the universe's total mass and energy. Dark energy acts as a repulsive force, counteracting the attractive force of gravity on cosmic scales. Its exact nature is still unknown, and understanding dark energy is one of the biggest open questions in cosmology and theoretical physics.");
  window.alert("Dark energy is a mysterious form of energy that is hypothesized to be responsible for the observed acceleration of the expansion of the universe. It is believed to make up about 68% of the universe's total mass and energy. Dark energy acts as a repulsive force, counteracting the attractive force of gravity on cosmic scales. Its exact nature is still unknown, and understanding dark energy is one of the biggest open questions in cosmology and theoretical physics.");
}

else if (message.includes('what is a supernova')) {
  speak("A supernova is a powerful and luminous explosion that occurs at the end of a massive star's life cycle. It results in the sudden release of a large amount of energy, causing the star to outshine entire galaxies for a brief period. Supernovae play a key role in enriching the interstellar medium with heavy elements and can trigger the formation of new stars. There are two main types of supernovae: Type I, which occurs in binary star systems, and Type II, which results from the collapse of a single massive star.");
  window.alert("A supernova is a powerful and luminous explosion that occurs at the end of a massive star's life cycle. It results in the sudden release of a large amount of energy, causing the star to outshine entire galaxies for a brief period. Supernovae play a key role in enriching the interstellar medium with heavy elements and can trigger the formation of new stars. There are two main types of supernovae: Type I, which occurs in binary star systems, and Type II, which results from the collapse of a single massive star.");
}

else if (message.includes('what is the Big Bang theory')) {
  speak("The Big Bang theory is the prevailing cosmological model that describes the early development of the universe. According to this theory, the universe began as a singularity approximately 13.8 billion years ago and has been expanding ever since. The Big Bang marked the beginning of space, time, matter, and energy. Observations such as the cosmic microwave background radiation, the abundance of light elements, and the large-scale structure of the universe provide strong evidence supporting the Big Bang theory.");
  window.alert("The Big Bang theory is the prevailing cosmological model that describes the early development of the universe. According to this theory, the universe began as a singularity approximately 13.8 billion years ago and has been expanding ever since. The Big Bang marked the beginning of space, time, matter, and energy. Observations such as the cosmic microwave background radiation, the abundance of light elements, and the large-scale structure of the universe provide strong evidence supporting the Big Bang theory.");
}

else if (message.includes('what is a light year')) {
  speak("A light year is a unit of distance used in astronomy to measure the vast distances between celestial objects. It is defined as the distance that light travels in one year in a vacuum, approximately 5.88 trillion miles or 9.46 trillion kilometers. Light years are commonly used to express distances to stars, galaxies, and other astronomical objects outside our solar system.");
  window.alert("A light year is a unit of distance used in astronomy to measure the vast distances between celestial objects. It is defined as the distance that light travels in one year in a vacuum, approximately 5.88 trillion miles or 9.46 trillion kilometers. Light years are commonly used to express distances to stars, galaxies, and other astronomical objects outside our solar system.");
}

else if (message.includes('what is the electromagnetic spectrum')) {
  speak("The electromagnetic spectrum is the range of all types of electromagnetic radiation, organized by wavelength or frequency. It includes, from longest wavelength to shortest, radio waves, microwaves, infrared radiation, visible light, ultraviolet radiation, X-rays, and gamma rays. Each type of radiation has different properties and uses, from communication and medical imaging to studying the universe.");
  window.alert("The electromagnetic spectrum is the range of all types of electromagnetic radiation, organized by wavelength or frequency. It includes, from longest wavelength to shortest, radio waves, microwaves, infrared radiation, visible light, ultraviolet radiation, X-rays, and gamma rays. Each type of radiation has different properties and uses, from communication and medical imaging to studying the universe.");
}

else if (message.includes('what is superconductivity')) {
  speak("Superconductivity is a quantum mechanical phenomenon where certain materials exhibit zero electrical resistance and expel magnetic fields below a critical temperature. This allows for the lossless flow of electric current and has potential applications in energy transmission, magnetic levitation, and medical imaging. Superconductors are used in MRI machines, particle accelerators, and experimental fusion reactors.");
  window.alert("Superconductivity is a quantum mechanical phenomenon where certain materials exhibit zero electrical resistance and expel magnetic fields below a critical temperature. This allows for the lossless flow of electric current and has potential applications in energy transmission, magnetic levitation, and medical imaging. Superconductors are used in MRI machines, particle accelerators, and experimental fusion reactors.");
}

else if (message.includes('what is world wide web')) {
  speak("The World Wide Web (WWW) is an information system on the internet that allows users to access and share documents and resources linked through hyperlinks. It is based on the Hypertext Transfer Protocol (HTTP) and consists of web pages, websites, and web applications accessible via web browsers.");
  window.alert("The World Wide Web (WWW) is an information system on the internet that allows users to access and share documents and resources linked through hyperlinks. It is based on the Hypertext Transfer Protocol (HTTP) and consists of web pages, websites, and web applications accessible via web browsers.");
}

else if (message.includes('what is cloud storage')) {
  speak("Cloud storage is a service model in which data is maintained, managed, and backed up remotely and made available to users over a network (typically the internet). It offers scalability, accessibility, and cost-effectiveness compared to traditional on-premises storage solutions.");
  window.alert("Cloud storage is a service model in which data is maintained, managed, and backed up remotely and made available to users over a network (typically the internet). It offers scalability, accessibility, and cost-effectiveness compared to traditional on-premises storage solutions.");
}
else if (message.includes('what is edge computing')) {
  speak("Edge computing is a distributed computing paradigm that brings computation and data storage closer to the location where it is needed, improving response times and saving bandwidth. It enables data processing and analysis to occur near the data source or edge device, rather than relying solely on centralized data centers.");
  window.alert("Edge computing is a distributed computing paradigm that brings computation and data storage closer to the location where it is needed, improving response times and saving bandwidth. It enables data processing and analysis to occur near the data source or edge device, rather than relying solely on centralized data centers.");
}
else if (message.includes('what is computer network')) {
  speak("A computer network is a set of interconnected devices, such as computers, servers, routers, and switches, that communicate with each other to share resources and information. Networks can be classified based on their geographic scope (LAN, WAN, MAN) and their connection method (wired or wireless).");
  window.alert("A computer network is a set of interconnected devices, such as computers, servers, routers, and switches, that communicate with each other to share resources and information. Networks can be classified based on their geographic scope (LAN, WAN, MAN) and their connection method (wired or wireless).");
}
else if (message.includes('what is operating system')) {
  speak("An operating system (OS) is a software that manages computer hardware and provides common services for computer programs. It acts as an intermediary between users and computer hardware, allowing users to interact with the hardware and run applications. Examples of operating systems include Windows, macOS, Linux, and Unix.");
  window.alert("An operating system (OS) is a software that manages computer hardware and provides common services for computer programs. It acts as an intermediary between users and computer hardware, allowing users to interact with the hardware and run applications. Examples of operating systems include Windows, macOS, Linux, and Unix.");
}
else if (message.includes('what is open source software')) {
  speak("Open source software is software with source code that anyone can inspect, modify, and enhance. It is typically developed in a collaborative and transparent manner, with the source code being freely available to the public. Examples of open source software include the Linux operating system, the Firefox web browser, and the Apache web server.");
  window.alert("Open source software is software with source code that anyone can inspect, modify, and enhance. It is typically developed in a collaborative and transparent manner, with the source code being freely available to the public. Examples of open source software include the Linux operating system, the Firefox web browser, and the Apache web server.");
}
else if (message.includes('what is closed source software')) {
  speak("Closed source software, also known as proprietary software, is software whose source code is not freely available to the public. It is usually developed by a single company or organization, and users must obtain a license to use, modify, or distribute the software. Examples of closed source software include Microsoft Windows, Adobe Photoshop, and Oracle Database.");
  window.alert("Closed source software, also known as proprietary software, is software whose source code is not freely available to the public. It is usually developed by a single company or organization, and users must obtain a license to use, modify, or distribute the software. Examples of closed source software include Microsoft Windows, Adobe Photoshop, and Oracle Database.");
}
else if (message.includes('what is encryption')) {
  speak("Encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
  window.alert("Encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
}
else if (message.includes('what is decryption')) {
  speak("Decryption is the process of converting ciphertext back into plaintext, thereby restoring the original data. It requires the use of the appropriate decryption key or algorithm to reverse the encryption process and make the data readable again. Decryption is essential for accessing encrypted data securely.");
  window.alert("Decryption is the process of converting ciphertext back into plaintext, thereby restoring the original data. It requires the use of the appropriate decryption key or algorithm to reverse the encryption process and make the data readable again. Decryption is essential for accessing encrypted data securely.");
}
else if (message.includes('what is cloud storage')) {
  speak("Cloud storage is a service model in which data is maintained, managed, and backed up remotely and made available to users over a network (typically the internet). It offers scalability, accessibility, and cost-effectiveness compared to traditional on-premises storage solutions.");
  window.alert("Cloud storage is a service model in which data is maintained, managed, and backed up remotely and made available to users over a network (typically the internet). It offers scalability, accessibility, and cost-effectiveness compared to traditional on-premises storage solutions.");
}
else if (message.includes('what is computer virus')) {
  speak("A computer virus is a type of malicious software that replicates itself and spreads to other computers or devices. It can cause various harmful effects, such as corrupting data, stealing personal information, and disrupting computer operations. Computer viruses often spread through infected email attachments, file downloads, or removable media.");
  window.alert("A computer virus is a type of malicious software that replicates itself and spreads to other computers or devices. It can cause various harmful effects, such as corrupting data, stealing personal information, and disrupting computer operations. Computer viruses often spread through infected email attachments, file downloads, or removable media.");
}
else if (message.includes('what is malware')) {
  speak("Malware, short for malicious software, is a broad category of software that is designed to cause harm to a computer system or its users. It includes viruses, worms, Trojans, ransomware, spyware, and adware, among other types of malicious programs. Malware can steal sensitive information, damage files, and disrupt system operations.");
  window.alert("Malware, short for malicious software, is a broad category of software that is designed to cause harm to a computer system or its users. It includes viruses, worms, Trojans, ransomware, spyware, and adware, among other types of malicious programs. Malware can steal sensitive information, damage files, and disrupt system operations.");
}
else if (message.includes('what is firewall')) {
  speak("A firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted internal network and untrusted external networks (such as the internet), allowing only authorized traffic to pass through and blocking or filtering potentially malicious traffic.");
  window.alert("A firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted internal network and untrusted external networks (such as the internet), allowing only authorized traffic to pass through and blocking or filtering potentially malicious traffic.");
}
else if (message.includes('what is data breach')) {
  speak("A data breach is a security incident in which sensitive, protected, or confidential data is accessed, stolen, or exposed by an unauthorized individual or entity. Data breaches can occur due to various factors, such as cyberattacks, insider threats, human error, or system vulnerabilities. They can lead to financial loss, reputational damage, and legal consequences for organizations.");
  window.alert("A data breach is a security incident in which sensitive, protected, or confidential data is accessed, stolen, or exposed by an unauthorized individual or entity. Data breaches can occur due to various factors, such as cyberattacks, insider threats, human error, or system vulnerabilities. They can lead to financial loss, reputational damage, and legal consequences for organizations.");
}
else if (message.includes('what is phishing')) {
  speak("Phishing is a cyberattack technique in which attackers impersonate legitimate individuals or organizations to deceive users into providing sensitive information, such as usernames, passwords, or financial details. Phishing attacks are often carried out via email, instant messaging, or social media, and they exploit human psychology and trust to trick victims into taking action.");
  window.alert("Phishing is a cyberattack technique in which attackers impersonate legitimate individuals or organizations to deceive users into providing sensitive information, such as usernames, passwords, or financial details. Phishing attacks are often carried out via email, instant messaging, or social media, and they exploit human psychology and trust to trick victims into taking action.");
}
else if (message.includes('what is social engineering')) {
  speak("Social engineering is a manipulation technique used by attackers to deceive individuals into divulging confidential information, performing actions, or compromising security measures. It exploits human psychology and emotions, such as trust, fear, or curiosity, to trick victims into providing access to sensitive information or systems.");
  window.alert("Social engineering is a manipulation technique used by attackers to deceive individuals into divulging confidential information, performing actions, or compromising security measures. It exploits human psychology and emotions, such as trust, fear, or curiosity, to trick victims into providing access to sensitive information or systems.");
}
else if (message.includes('what is cybercrime')) {
  speak("Cybercrime refers to criminal activities that are carried out using computers, networks, or the internet. It includes a wide range of illicit activities, such as hacking, identity theft, fraud, phishing, malware distribution, cyberstalking, and online harassment. Cybercrime poses significant threats to individuals, organizations, and governments worldwide.");
  window.alert("Cybercrime refers to criminal activities that are carried out using computers, networks, or the internet. It includes a wide range of illicit activities, such as hacking, identity theft, fraud, phishing, malware distribution, cyberstalking, and online harassment. Cybercrime poses significant threats to individuals, organizations, and governments worldwide.");
}
else if (message.includes('what is digital footprint')) {
  speak("A digital footprint is the trail of data and information that individuals leave behind when using digital devices and the internet. It includes records of online activities, such as browsing history, social media posts, emails, downloads, and transactions. Digital footprints can have privacy implications and may be used by companies or governments to track or profile individuals.");
  window.alert("A digital footprint is the trail of data and information that individuals leave behind when using digital devices and the internet. It includes records of online activities, such as browsing history, social media posts, emails, downloads, and transactions. Digital footprints can have privacy implications and may be used by companies or governments to track or profile individuals.");
}
else if (message.includes('what is network security')) {
  speak("Network security refers to the policies, procedures, and technologies implemented to protect a network infrastructure from unauthorized access, misuse, or modification. It involves measures such as firewalls, intrusion detection systems (IDS), virtual private networks (VPNs), and access control mechanisms to safeguard data and resources.");
  window.alert("Network security refers to the policies, procedures, and technologies implemented to protect a network infrastructure from unauthorized access, misuse, or modification. It involves measures such as firewalls, intrusion detection systems (IDS), virtual private networks (VPNs), and access control mechanisms to safeguard data and resources.");
}
else if (message.includes('what is endpoint security')) {
  speak("Endpoint security focuses on protecting endpoints, such as computers, laptops, smartphones, and other devices, from cyber threats. It involves installing security software, such as antivirus programs and intrusion prevention systems (IPS), on endpoints to detect and block malicious activities and vulnerabilities.");
  window.alert("Endpoint security focuses on protecting endpoints, such as computers, laptops, smartphones, and other devices, from cyber threats. It involves installing security software, such as antivirus programs and intrusion prevention systems (IPS), on endpoints to detect and block malicious activities and vulnerabilities.");
}
else if (message.includes('what is cloud security')) {
  speak("Cloud security refers to the set of policies, controls, technologies, and procedures implemented to protect data, applications, and infrastructure hosted in cloud environments. It involves ensuring confidentiality, integrity, and availability of cloud-based resources and mitigating risks associated with cloud computing, such as data breaches and unauthorized access.");
  window.alert("Cloud security refers to the set of policies, controls, technologies, and procedures implemented to protect data, applications, and infrastructure hosted in cloud environments. It involves ensuring confidentiality, integrity, and availability of cloud-based resources and mitigating risks associated with cloud computing, such as data breaches and unauthorized access.");
}
else if (message.includes('what is data encryption')) {
  speak("Data encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
  window.alert("Data encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
}
else if (message.includes('what is multi-factor authentication')) {
  speak("Multi-factor authentication (MFA) is a security mechanism that requires users to provide multiple forms of verification to access a system or application. It typically combines two or more factors, such as passwords, biometric data (fingerprint, facial recognition), security tokens, or one-time codes sent to a mobile device, to enhance security and prevent unauthorized access.");
  window.alert("Multi-factor authentication (MFA) is a security mechanism that requires users to provide multiple forms of verification to access a system or application. It typically combines two or more factors, such as passwords, biometric data (fingerprint, facial recognition), security tokens, or one-time codes sent to a mobile device, to enhance security and prevent unauthorized access.");
}
else if (message.includes('what is vulnerability management')) {
  speak("Vulnerability management is the process of identifying, assessing, prioritizing, and mitigating security vulnerabilities in computer systems, networks, and applications. It involves regularly scanning and testing systems for vulnerabilities, applying patches and updates, and implementing security controls to reduce the risk of exploitation by attackers.");
  window.alert("Vulnerability management is the process of identifying, assessing, prioritizing, and mitigating security vulnerabilities in computer systems, networks, and applications. It involves regularly scanning and testing systems for vulnerabilities, applying patches and updates, and implementing security controls to reduce the risk of exploitation by attackers.");
}
else if (message.includes('what is incident response')) {
  speak("Incident response is the process of responding to and managing security incidents, such as cyberattacks, data breaches, and system compromises. It involves detecting and analyzing security incidents, containing the damage, eradicating the threat, and restoring affected systems to normal operation. Incident response plans outline procedures and roles for addressing security incidents effectively.");
  window.alert("Incident response is the process of responding to and managing security incidents, such as cyberattacks, data breaches, and system compromises. It involves detecting and analyzing security incidents, containing the damage, eradicating the threat, and restoring affected systems to normal operation. Incident response plans outline procedures and roles for addressing security incidents effectively.");
}
else if (message.includes('what is penetration testing')) {
  speak("Penetration testing, also known as pen testing or ethical hacking, is a simulated cyberattack conducted to identify and exploit security vulnerabilities in a system, network, or application. It involves authorized security professionals performing controlled attacks to assess the effectiveness of security controls and determine potential weaknesses that could be exploited by real attackers.");
  window.alert("Penetration testing, also known as pen testing or ethical hacking, is a simulated cyberattack conducted to identify and exploit security vulnerabilities in a system, network, or application. It involves authorized security professionals performing controlled attacks to assess the effectiveness of security controls and determine potential weaknesses that could be exploited by real attackers.");
}
else if (message.includes('what is security awareness training')) {
  speak("Security awareness training is an educational program designed to teach individuals about cybersecurity risks, best practices, and procedures to prevent security incidents. It aims to raise awareness among employees, contractors, and users about common threats, such as phishing, malware, and social engineering, and empower them to make informed decisions to protect sensitive information and resources.");
  window.alert("Security awareness training is an educational program designed to teach individuals about cybersecurity risks, best practices, and procedures to prevent security incidents. It aims to raise awareness among employees, contractors, and users about common threats, such as phishing, malware, and social engineering, and empower them to make informed decisions to protect sensitive information and resources.");
}
else if (message.includes('what is zero day vulnerability')) {
  speak("A zero-day vulnerability is a security flaw or weakness in software, hardware, or firmware that is unknown to the vendor or developer and has not been patched or mitigated. Zero-day vulnerabilities pose a significant risk because attackers can exploit them to launch attacks before a patch or fix is available, leaving systems vulnerable to exploitation.");
  window.alert("A zero-day vulnerability is a security flaw or weakness in software, hardware, or firmware that is unknown to the vendor or developer and has not been patched or mitigated. Zero-day vulnerabilities pose a significant risk because attackers can exploit them to launch attacks before a patch or fix is available, leaving systems vulnerable to exploitation.");
}
else if (message.includes('what is cyber threat intelligence')) {
  speak("Cyber threat intelligence (CTI) is information collected, analyzed, and disseminated to anticipate, detect, and respond to cyber threats and attacks. It involves gathering data on adversaries, tactics, techniques, and procedures (TTPs), vulnerabilities, and emerging threats to improve security posture and enhance incident response capabilities.");
  window.alert("Cyber threat intelligence (CTI) is information collected, analyzed, and disseminated to anticipate, detect, and respond to cyber threats and attacks. It involves gathering data on adversaries, tactics, techniques, and procedures (TTPs), vulnerabilities, and emerging threats to improve security posture and enhance incident response capabilities.");
}
else if (message.includes('what is blockchain technology')) {
  speak("Blockchain technology is a decentralized, distributed ledger system that records transactions across multiple computers in a secure and transparent manner. It enables peer-to-peer transactions without the need for intermediaries, such as banks or financial institutions, and provides immutability, transparency, and integrity of data.");
  window.alert("Blockchain technology is a decentralized, distributed ledger system that records transactions across multiple computers in a secure and transparent manner. It enables peer-to-peer transactions without the need for intermediaries, such as banks or financial institutions, and provides immutability, transparency, and integrity of data.");
}
else if (message.includes('what is crypto currency')) {
  speak("Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates independently of a central authority, such as a government or financial institution. It is based on blockchain technology and enables secure, transparent, and decentralized peer-to-peer transactions. Examples of cryptocurrencies include Bitcoin, Ethereum, and Ripple.");
  window.alert("Cryptocurrency is a digital or virtual currency that uses cryptography for security and operates independently of a central authority, such as a government or financial institution. It is based on blockchain technology and enables secure, transparent, and decentralized peer-to-peer transactions. Examples of cryptocurrencies include Bitcoin, Ethereum, and Ripple.");
}
else if (message.includes('what is distributed ledger')) {
  speak("A distributed ledger is a database that is spread across multiple sites, regions, or participants, and is synchronized via consensus protocols. It records transactions or other data entries in a secure, transparent, and tamper-resistant manner. Distributed ledgers are commonly used in blockchain technology.");
  window.alert("A distributed ledger is a database that is spread across multiple sites, regions, or participants, and is synchronized via consensus protocols. It records transactions or other data entries in a secure, transparent, and tamper-resistant manner. Distributed ledgers are commonly used in blockchain technology.");
}
else if (message.includes('what is smart contract')) {
  speak("A smart contract is a self-executing contract with the terms of the agreement written into code. It automatically enforces and executes the terms of the contract when predefined conditions are met. Smart contracts are deployed and run on blockchain platforms, such as Ethereum, and can facilitate various transactions and agreements without the need for intermediaries.");
  window.alert("A smart contract is a self-executing contract with the terms of the agreement written into code. It automatically enforces and executes the terms of the contract when predefined conditions are met. Smart contracts are deployed and run on blockchain platforms, such as Ethereum, and can facilitate various transactions and agreements without the need for intermediaries.");
}
else if (message.includes('what is consensus mechanism')) {
  speak("A consensus mechanism is a protocol or algorithm used to achieve agreement among participants in a distributed network on the validity of transactions or data entries. It ensures that all nodes in the network reach consensus and maintain a consistent and secure ledger. Common consensus mechanisms include Proof of Work (PoW), Proof of Stake (PoS), and Delegated Proof of Stake (DPoS).");
  window.alert("A consensus mechanism is a protocol or algorithm used to achieve agreement among participants in a distributed network on the validity of transactions or data entries. It ensures that all nodes in the network reach consensus and maintain a consistent and secure ledger. Common consensus mechanisms include Proof of Work (PoW), Proof of Stake (PoS), and Delegated Proof of Stake (DPoS).");
}
else if (message.includes('what is tokenization')) {
  speak("Tokenization is the process of converting real-world assets or rights into digital tokens on a blockchain. It represents ownership or access rights to assets, such as securities, real estate, or intellectual property, in a digital form. Tokenization enables fractional ownership, liquidity, and transferability of assets and can streamline the process of issuing and trading assets.");
  window.alert("Tokenization is the process of converting real-world assets or rights into digital tokens on a blockchain. It represents ownership or access rights to assets, such as securities, real estate, or intellectual property, in a digital form. Tokenization enables fractional ownership, liquidity, and transferability of assets and can streamline the process of issuing and trading assets.");
}
else if (message.includes('what is decentralized finance')) {
  speak("Decentralized finance (DeFi) refers to a set of financial services and applications built on blockchain platforms that operate without traditional intermediaries, such as banks or brokerages. DeFi protocols enable peer-to-peer lending, borrowing, trading, and other financial activities in a decentralized and permissionless manner, typically using smart contracts.");
  window.alert("Decentralized finance (DeFi) refers to a set of financial services and applications built on blockchain platforms that operate without traditional intermediaries, such as banks or brokerages. DeFi protocols enable peer-to-peer lending, borrowing, trading, and other financial activities in a decentralized and permissionless manner, typically using smart contracts.");
}
else if (message.includes('what is non-fungible token')) {
  speak("A non-fungible token (NFT) is a unique digital asset that represents ownership or proof of authenticity of a specific item or piece of content, such as artwork, collectibles, or virtual real estate. Unlike cryptocurrencies such as Bitcoin or Ethereum, which are fungible and interchangeable, NFTs are indivisible and cannot be replicated or exchanged on a one-to-one basis.");
  window.alert("A non-fungible token (NFT) is a unique digital asset that represents ownership or proof of authenticity of a specific item or piece of content, such as artwork, collectibles, or virtual real estate. Unlike cryptocurrencies such as Bitcoin or Ethereum, which are fungible and interchangeable, NFTs are indivisible and cannot be replicated or exchanged on a one-to-one basis.");
}
else if (message.includes('what is supply chain management')) {
  speak("Supply chain management (SCM) is the management of the flow of goods, services, information, and finances involved in the production, distribution, and delivery of products from suppliers to customers. It encompasses various activities, such as procurement, inventory management, logistics, and coordination among suppliers, manufacturers, retailers, and customers.");
  window.alert("Supply chain management (SCM) is the management of the flow of goods, services, information, and finances involved in the production, distribution, and delivery of products from suppliers to customers. It encompasses various activities, such as procurement, inventory management, logistics, and coordination among suppliers, manufacturers, retailers, and customers.");
}
else if (message.includes('what is internet governance')) {
  speak("Internet governance refers to the processes, policies, and principles governing the use, management, and regulation of the internet. It involves multi-stakeholder collaboration among governments, organizations, technical experts, businesses, and civil society to address issues such as internet access, cybersecurity, privacy, intellectual property, and digital rights.");
  window.alert("Internet governance refers to the processes, policies, and principles governing the use, management, and regulation of the internet. It involves multi-stakeholder collaboration among governments, organizations, technical experts, businesses, and civil society to address issues such as internet access, cybersecurity, privacy, intellectual property, and digital rights.");
}
else if (message.includes('what is digital transformation')) {
  speak("Digital transformation is the process of leveraging digital technologies to fundamentally change business operations, processes, and models to adapt to evolving market conditions and customer expectations. It involves integrating digital technologies, such as cloud computing, data analytics, artificial intelligence, and automation, across all aspects of an organization to drive innovation, efficiency, and growth.");
  window.alert("Digital transformation is the process of leveraging digital technologies to fundamentally change business operations, processes, and models to adapt to evolving market conditions and customer expectations. It involves integrating digital technologies, such as cloud computing, data analytics, artificial intelligence, and automation, across all aspects of an organization to drive innovation, efficiency, and growth.");
}
else if (message.includes('what is remote work')) {
  speak("Remote work, also known as telecommuting or telework, is a work arrangement in which employees can perform their job duties from locations outside of the traditional office environment. It typically involves using technology, such as computers, internet connectivity, and collaboration tools, to communicate and collaborate with colleagues and complete tasks remotely.");
  window.alert("Remote work, also known as telecommuting or telework, is a work arrangement in which employees can perform their job duties from locations outside of the traditional office environment. It typically involves using technology, such as computers, internet connectivity, and collaboration tools, to communicate and collaborate with colleagues and complete tasks remotely.");
}
else if (message.includes('what is a printed circuit board')) {
  speak("A printed circuit board (PCB) is a board used for mounting and interconnecting electronic components. It consists of conductive tracks, pads, and other features etched from copper sheets laminated onto a non-conductive substrate.");
  window.alert("A printed circuit board (PCB) is a board used for mounting and interconnecting electronic components. It consists of conductive tracks, pads, and other features etched from copper sheets laminated onto a non-conductive substrate.");
}
else if (message.includes('what is analog electronics')) {
  speak("Analog electronics involves circuits and systems in which the signal can vary continuously over a range. Analog devices process analog signals, which are continuous signals that vary over time, such as sound or light intensity.");
  window.alert("Analog electronics involves circuits and systems in which the signal can vary continuously over a range. Analog devices process analog signals, which are continuous signals that vary over time, such as sound or light intensity.");
}
else if (message.includes('what is digital electronics')) {
  speak("Digital electronics deals with circuits and systems where the signal exists in one of two discrete states: high or low, representing binary 1 or 0. Digital systems are used in computers, digital communications, and many other applications.");
  window.alert("Digital electronics deals with circuits and systems where the signal exists in one of two discrete states: high or low, representing binary 1 or 0. Digital systems are used in computers, digital communications, and many other applications.");
}
else if (message.includes('what is a power supply')) {
  speak("A power supply is an electronic device that provides electric power to an electrical load. It converts electrical energy from a source, such as a wall outlet, into a usable form for electronic devices and systems.");
  window.alert("A power supply is an electronic device that provides electric power to an electrical load. It converts electrical energy from a source, such as a wall outlet, into a usable form for electronic devices and systems.");
}
else if (message.includes('what is a signal generator')) {
  speak("A signal generator is an electronic device that generates electrical signals with set characteristics, such as frequency, amplitude, and waveform. It is used for testing and troubleshooting electronic devices.");
  window.alert("A signal generator is an electronic device that generates electrical signals with set characteristics, such as frequency, amplitude, and waveform. It is used for testing and troubleshooting electronic devices.");
}
else if (message.includes('what is modulation')) {
  speak("Modulation is the process of varying one or more properties of a carrier signal, such as its amplitude, frequency, or phase, in order to transmit data. It is a fundamental technique in telecommunications and broadcasting.");
  window.alert("Modulation is the process of varying one or more properties of a carrier signal, such as its amplitude, frequency, or phase, in order to transmit data. It is a fundamental technique in telecommunications and broadcasting.");
}

else if (message.includes('what is a filter')) {
  speak("A filter is an electronic circuit that removes unwanted components or features from a signal. Filters can be used to eliminate noise, select certain frequencies, or shape the spectral content of signals.");
  window.alert("A filter is an electronic circuit that removes unwanted components or features from a signal. Filters can be used to eliminate noise, select certain frequencies, or shape the spectral content of signals.");
}

else if (message.includes('what is a communication system')) {
  speak("A communication system is a set of components and protocols that work together to transmit information from a sender to a receiver. It includes devices like transmitters, receivers, and communication channels, and methods such as modulation and encoding.");
  window.alert("A communication system is a set of components and protocols that work together to transmit information from a sender to a receiver. It includes devices like transmitters, receivers, and communication channels, and methods such as modulation and encoding.");
}

else if (message.includes('what is a semiconductor')) {
  speak("A semiconductor is a material that has electrical conductivity between a conductor and an insulator. Semiconductors are used in the manufacture of electronic components like diodes, transistors, and integrated circuits.");
  window.alert("A semiconductor is a material that has electrical conductivity between a conductor and an insulator. Semiconductors are used in the manufacture of electronic components like diodes, transistors, and integrated circuits.");
}

else if (message.includes('what is a relay')) {
  speak("A relay is an electrically operated switch that uses an electromagnet to mechanically operate a set of contacts. Relays are used to control a high-power circuit with a low-power signal, often providing isolation between control and power circuits.");
  window.alert("A relay is an electrically operated switch that uses an electromagnet to mechanically operate a set of contacts. Relays are used to control a high-power circuit with a low-power signal, often providing isolation between control and power circuits.");
}

else if (message.includes('what is an amplifier')) {
  speak("An amplifier is an electronic device that increases the power, voltage, or current of a signal. Amplifiers are used in audio equipment, wireless communications, and many other applications to boost signal strength.");
  window.alert("An amplifier is an electronic device that increases the power, voltage, or current of a signal. Amplifiers are used in audio equipment, wireless communications, and many other applications to boost signal strength.");
}

else if (message.includes('what is a transformer')) {
  speak("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It is used to increase or decrease voltage levels in power transmission and distribution.");
  window.alert("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It is used to increase or decrease voltage levels in power transmission and distribution.");
}

else if (message.includes('what is Ohm\'s Law')) {
  speak("Ohm's Law is a fundamental principle in electronics and electrical engineering that states the relationship between voltage, current, and resistance. It is expressed as V = IR, where V is voltage, I is current, and R is resistance.");
  window.alert("Ohm's Law is a fundamental principle in electronics and electrical engineering that states the relationship between voltage, current, and resistance. It is expressed as V = IR, where V is voltage, I is current, and R is resistance.");
}

else if (message.includes('what is Kirchhoff\'s Law')) {
  speak("Kirchhoff's Laws consist of two rules for electrical circuits: Kirchhoff's Current Law (KCL) states that the total current entering a junction equals the total current leaving the junction, and Kirchhoff's Voltage Law (KVL) states that the total voltage around a closed loop equals zero.");
  window.alert("Kirchhoff's Laws consist of two rules for electrical circuits: Kirchhoff's Current Law (KCL) states that the total current entering a junction equals the total current leaving the junction, and Kirchhoff's Voltage Law (KVL) states that the total voltage around a closed loop equals zero.");
}

else if (message.includes('what is a logic gate')) {
  speak("A logic gate is a basic building block of digital circuits that performs a logical operation on one or more binary inputs to produce a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR.");
  window.alert("A logic gate is a basic building block of digital circuits that performs a logical operation on one or more binary inputs to produce a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR.");
}

else if (message.includes('what is a phase shifter')) {
  speak("A phase shifter is a device that changes the phase of a signal while maintaining its amplitude and frequency. Phase shifters are used in communication systems, signal processing, and control systems to manipulate the phase of signals.");
  window.alert("A phase shifter is a device that changes the phase of a signal while maintaining its amplitude and frequency. Phase shifters are used in communication systems, signal processing, and control systems to manipulate the phase of signals.");
}

else if (message.includes('what is a comparator')) {
  speak("A comparator is an electronic device that compares two voltages or currents and outputs a digital signal indicating which is larger. Comparators are used in applications like zero-crossing detectors, analog-to-digital converters, and oscillators.");
  window.alert("A comparator is an electronic device that compares two voltages or currents and outputs a digital signal indicating which is larger. Comparators are used in applications like zero-crossing detectors, analog-to-digital converters, and oscillators.");
}

else if (message.includes('what is a voltage regulator')) {
  speak("A voltage regulator is an electronic circuit or device that maintains a constant output voltage regardless of changes in the input voltage or load conditions. Voltage regulators are used in power supplies to ensure stable operation of electronic equipment.");
  window.alert("A voltage regulator is an electronic circuit or device that maintains a constant output voltage regardless of changes in the input voltage or load conditions. Voltage regulators are used in power supplies to ensure stable operation of electronic equipment.");
}

else if (message.includes('what is a thyristor')) {
  speak("A thyristor is a solid-state semiconductor device with four layers of alternating p- and n-type materials. It acts as a switch, conducting when its gate receives a triggering current and continuing to conduct while the voltage across it is positive. Thyristors are used in power control and switching applications.");
  window.alert("A thyristor is a solid-state semiconductor device with four layers of alternating p- and n-type materials. It acts as a switch, conducting when its gate receives a triggering current and continuing to conduct while the voltage across it is positive. Thyristors are used in power control and switching applications.");
}
else if (message.includes('what is a plc')) {
  speak("A Programmable Logic Controller (PLC) is an industrial digital computer that has been ruggedized and adapted for the control of manufacturing processes. PLCs are used to automate machinery, assembly lines, and other industrial processes.");
  window.alert("A Programmable Logic Controller (PLC) is an industrial digital computer that has been ruggedized and adapted for the control of manufacturing processes. PLCs are used to automate machinery, assembly lines, and other industrial processes.");
}
else if (message.includes('what is a power factor')) {
  speak("Power factor is the ratio of real power used by a load to the apparent power flowing in the circuit. It is a measure of how effectively electrical power is being used, and a power factor close to 1 indicates efficient utilization of electrical power.");
  window.alert("Power factor is the ratio of real power used by a load to the apparent power flowing in the circuit. It is a measure of how effectively electrical power is being used, and a power factor close to 1 indicates efficient utilization of electrical power.");
}
else if (message.includes('what is a signal conditioner')) {
  speak("A signal conditioner is a device that converts one type of electrical signal into another type of signal. Signal conditioners are used to amplify, filter, or isolate signals to make them suitable for further processing or analysis.");
  window.alert("A signal conditioner is a device that converts one type of electrical signal into another type of signal. Signal conditioners are used to amplify, filter, or isolate signals to make them suitable for further processing or analysis.");
}
else if (message.includes('what is a bus in electronics')) {
  speak("A bus in electronics is a communication system that transfers data between components inside a computer or between computers. It is a set of parallel wires that connect multiple components and allows for data transfer between them.");
  window.alert("A bus in electronics is a communication system that transfers data between components inside a computer or between computers. It is a set of parallel wires that connect multiple components and allows for data transfer between them.");
}
else if (message.includes('what is a multiplexer')) {
  speak("A multiplexer, or MUX, is a device that combines multiple input signals into a single output signal. It selects one of the input signals based on control signals and forwards it to the output, effectively allowing multiple signals to share a single communication channel.");
  window.alert("A multiplexer, or MUX, is a device that combines multiple input signals into a single output signal. It selects one of the input signals based on control signals and forwards it to the output, effectively allowing multiple signals to share a single communication channel.");
}
else if (message.includes('what is a demultiplexer')) {
  speak("A demultiplexer, or DEMUX, is a device that takes a single input signal and routes it to one of several output lines. It is the reverse of a multiplexer and is used in applications where data needs to be distributed to multiple destinations.");
  window.alert("A demultiplexer, or DEMUX, is a device that takes a single input signal and routes it to one of several output lines. It is the reverse of a multiplexer and is used in applications where data needs to be distributed to multiple destinations.");
}
else if (message.includes('what is a power amplifier')) {
  speak("A power amplifier is an electronic device that increases the power of a signal. It amplifies low-power signals to a level suitable for driving loads such as speakers or transmitting antennas, and is commonly used in audio and communication systems.");
  window.alert("A power amplifier is an electronic device that increases the power of a signal. It amplifies low-power signals to a level suitable for driving loads such as speakers or transmitting antennas, and is commonly used in audio and communication systems.");
}

else if (message.includes('what is a voltage divider')) {
  speak("A voltage divider is a simple circuit that uses resistors to produce a voltage that is a fraction of the input voltage. It is commonly used to create reference voltages or to reduce the magnitude of a voltage signal for measurement or interfacing with other circuits.");
  window.alert("A voltage divider is a simple circuit that uses resistors to produce a voltage that is a fraction of the input voltage. It is commonly used to create reference voltages or to reduce the magnitude of a voltage signal for measurement or interfacing with other circuits.");
}

else if (message.includes('what is a heat sink')) {
  speak("A heat sink is a passive heat exchanger that transfers the heat generated by an electronic or mechanical device to a fluid medium, often air or liquid, to prevent the device from overheating. Heat sinks are commonly used in power transistors, CPUs, and other high-power devices.");
  window.alert("A heat sink is a passive heat exchanger that transfers the heat generated by an electronic or mechanical device to a fluid medium, often air or liquid, to prevent the device from overheating. Heat sinks are commonly used in power transistors, CPUs, and other high-power devices.");
}

else if (message.includes('what is a waveform')) {
  speak("A waveform is a graphical representation of a signal as a function of time, displaying how the signal varies over time. Common waveforms include sine waves, square waves, and triangular waves, and they are fundamental in signal analysis and processing.");
  window.alert("A waveform is a graphical representation of a signal as a function of time, displaying how the signal varies over time. Common waveforms include sine waves, square waves, and triangular waves, and they are fundamental in signal analysis and processing.");
}

else if (message.includes('what is a microcontroller')) {
  speak("A microcontroller is a compact integrated circuit designed to govern a specific operation in an embedded system. It contains a processor, memory, and input/output peripherals on a single chip and is used in devices such as automobiles, home appliances, and industrial control systems.");
  window.alert("A microcontroller is a compact integrated circuit designed to govern a specific operation in an embedded system. It contains a processor, memory, and input/output peripherals on a single chip and is used in devices such as automobiles, home appliances, and industrial control systems.");
}

else if (message.includes('what is an FPGA')) {
  speak("An FPGA, or Field-Programmable Gate Array, is an integrated circuit that can be configured by the customer or designer after manufacturing. FPGAs are used in applications that require high-speed data processing, custom hardware functionality, and reconfigurability.");
  window.alert("An FPGA, or Field-Programmable Gate Array, is an integrated circuit that can be configured by the customer or designer after manufacturing. FPGAs are used in applications that require high-speed data processing, custom hardware functionality, and reconfigurability.");
}

else if (message.includes('what is an embedded system')) {
  speak("An embedded system is a dedicated computer system designed to perform one or a few specific tasks, often with real-time computing constraints. It is embedded as part of a larger device and includes both hardware and software components.");
  window.alert("An embedded system is a dedicated computer system designed to perform one or a few specific tasks, often with real-time computing constraints. It is embedded as part of a larger device and includes both hardware and software components.");
}

else if (message.includes('what is a bus in electronics')) {
  speak("A bus in electronics is a communication system that transfers data between components inside a computer or between computers. It allows multiple devices to communicate with each other by sharing a common data path.");
  window.alert("A bus in electronics is a communication system that transfers data between components inside a computer or between computers. It allows multiple devices to communicate with each other by sharing a common data path.");
}

else if (message.includes('what is a system on a chip')) {
  speak("A System on a Chip (SoC) is an integrated circuit that consolidates all components of a computer or other electronic system into a single chip. It typically includes a processor, memory, input/output ports, and secondary storage, and is used in smartphones, tablets, and other compact devices.");
  window.alert("A System on a Chip (SoC) is an integrated circuit that consolidates all components of a computer or other electronic system into a single chip. It typically includes a processor, memory, input/output ports, and secondary storage, and is used in smartphones, tablets, and other compact devices.");
}

else if (message.includes('what is a real-time operating system')) {
  speak("A Real-Time Operating System (RTOS) is an operating system designed to process data as it comes in, typically within a specific time constraint. RTOS is used in systems that require precise timing and high reliability, such as industrial robots, medical devices, and automotive control systems.");
  window.alert("A Real-Time Operating System (RTOS) is an operating system designed to process data as it comes in, typically within a specific time constraint. RTOS is used in systems that require precise timing and high reliability, such as industrial robots, medical devices, and automotive control systems.");
}

else if (message.includes('what is VLSI')) {
  speak("VLSI, or Very-Large-Scale Integration, is the process of creating integrated circuits by combining thousands or millions of transistors into a single chip. VLSI technology is used in the design and fabrication of microprocessors, memory chips, and application-specific integrated circuits (ASICs).");
  window.alert("VLSI, or Very-Large-Scale Integration, is the process of creating integrated circuits by combining thousands or millions of transistors into a single chip. VLSI technology is used in the design and fabrication of microprocessors, memory chips, and application-specific integrated circuits (ASICs).");
}
else if (message.includes('what is an ASIC')) {
  speak("An ASIC, or Application-Specific Integrated Circuit, is a customized integrated circuit designed for a particular use rather than for general-purpose use. ASICs are used in a variety of applications, such as mobile phones, automotive systems, and medical devices.");
  window.alert("An ASIC, or Application-Specific Integrated Circuit, is a customized integrated circuit designed for a particular use rather than for general-purpose use. ASICs are used in a variety of applications, such as mobile phones, automotive systems, and medical devices.");
}

else if (message.includes('what is a PCB design')) {
  speak("PCB design is the process of designing the layout and routing of a printed circuit board (PCB). It involves placing electronic components on a board and connecting them with conductive traces, ensuring signal integrity and functionality. PCB design tools are used to create schematics and layout designs.");
  window.alert("PCB design is the process of designing the layout and routing of a printed circuit board (PCB). It involves placing electronic components on a board and connecting them with conductive traces, ensuring signal integrity and functionality. PCB design tools are used to create schematics and layout designs.");
}

else if (message.includes('what is a MEMS')) {
  speak("MEMS, or Micro-Electro-Mechanical Systems, are miniature devices that combine electrical and mechanical components at the microscale. They are used in a wide range of applications, including sensors, actuators, and microfluidic devices in industries such as automotive, medical, and consumer electronics.");
  window.alert("MEMS, or Micro-Electro-Mechanical Systems, are miniature devices that combine electrical and mechanical components at the microscale. They are used in a wide range of applications, including sensors, actuators, and microfluidic devices in industries such as automotive, medical, and consumer electronics.");
}

else if (message.includes('what is a signal processing')) {
  speak("Signal processing is the analysis, interpretation, and manipulation of signals. It involves techniques to improve signal quality, extract information, and convert signals to different formats. Signal processing is used in various applications, including communications, audio processing, and image processing.");
  window.alert("Signal processing is the analysis, interpretation, and manipulation of signals. It involves techniques to improve signal quality, extract information, and convert signals to different formats. Signal processing is used in various applications, including communications, audio processing, and image processing.");
}

else if (message.includes('what is an IoT device')) {
  speak("An IoT, or Internet of Things, device is a physical object embedded with sensors, software, and other technologies that connect and exchange data with other devices and systems over the internet. IoT devices are used in smart homes, industrial automation, healthcare, and more.");
  window.alert("An IoT, or Internet of Things, device is a physical object embedded with sensors, software, and other technologies that connect and exchange data with other devices and systems over the internet. IoT devices are used in smart homes, industrial automation, healthcare, and more.");
}

else if (message.includes('what is a photovoltaic cell')) {
  speak("A photovoltaic cell, or solar cell, is a device that converts light into electrical energy using the photovoltaic effect. It is the fundamental building block of solar panels and is used to generate renewable energy from sunlight.");
  window.alert("A photovoltaic cell, or solar cell, is a device that converts light into electrical energy using the photovoltaic effect. It is the fundamental building block of solar panels and is used to generate renewable energy from sunlight.");
}

else if (message.includes('what is an electric vehicle')) {
  speak("An electric vehicle (EV) is a vehicle that is powered by electric motors using energy stored in batteries or another energy storage device. EVs are considered more environmentally friendly compared to internal combustion engine vehicles and include cars, buses, and motorcycles.");
  window.alert("An electric vehicle (EV) is a vehicle that is powered by electric motors using energy stored in batteries or another energy storage device. EVs are considered more environmentally friendly compared to internal combustion engine vehicles and include cars, buses, and motorcycles.");
}

else if (message.includes('what is a capacitor bank')) {
  speak("A capacitor bank is a group of capacitors connected in parallel or series to store electrical energy and provide power factor correction in electrical power systems. They are used to improve the efficiency of the power system by reducing the reactive power component.");
  window.alert("A capacitor bank is a group of capacitors connected in parallel or series to store electrical energy and provide power factor correction in electrical power systems. They are used to improve the efficiency of the power system by reducing the reactive power component.");
}

else if (message.includes('what is a relay logic')) {
  speak("Relay logic is a method of implementing control circuits using electrical relays. It involves using relays to create logical operations such as AND, OR, and NOT functions. Relay logic was widely used in industrial control systems before the advent of programmable logic controllers (PLCs).");
  window.alert("Relay logic is a method of implementing control circuits using electrical relays. It involves using relays to create logical operations such as AND, OR, and NOT functions. Relay logic was widely used in industrial control systems before the advent of programmable logic controllers (PLCs).");
}

else if (message.includes('what is a sine wave')) {
  speak("A sine wave is a smooth periodic oscillation that is mathematically described by the sine function. It is characterized by its amplitude, frequency, and phase and is fundamental in various fields such as signal processing, electrical engineering, and acoustics.");
  window.alert("A sine wave is a smooth periodic oscillation that is mathematically described by the sine function. It is characterized by its amplitude, frequency, and phase and is fundamental in various fields such as signal processing, electrical engineering, and acoustics.");
}

else if (message.includes('what is a power grid')) {
  speak("A power grid is an interconnected network for delivering electricity from producers to consumers. It consists of generation stations, transmission lines, substations, and distribution lines. The power grid ensures that electrical power is efficiently transmitted and distributed across large areas.");
  window.alert("A power grid is an interconnected network for delivering electricity from producers to consumers. It consists of generation stations, transmission lines, substations, and distribution lines. The power grid ensures that electrical power is efficiently transmitted and distributed across large areas.");
}

else if (message.includes('what is thermal runaway')) {
  speak("Thermal runaway is a condition where an increase in temperature causes further increases in temperature, often leading to destructive results. It occurs in semiconductors, batteries, and other electronic components when heat generated exceeds the heat dissipated, potentially leading to failure or fire.");
  window.alert("Thermal runaway is a condition where an increase in temperature causes further increases in temperature, often leading to destructive results. It occurs in semiconductors, batteries, and other electronic components when heat generated exceeds the heat dissipated, potentially leading to failure or fire.");
}

else if (message.includes('what is concrete')) {
  speak("Concrete is a composite material made from a mixture of cement, aggregates (such as sand and gravel), water, and sometimes admixtures. It is widely used in construction due to its strength, durability, and versatility.");
  window.alert("Concrete is a composite material made from a mixture of cement, aggregates (such as sand and gravel), water, and sometimes admixtures. It is widely used in construction due to its strength, durability, and versatility.");
}
else if (message.includes('what is reinforcement in concrete')) {
  speak("Reinforcement in concrete involves embedding steel bars, known as rebar, or mesh within the concrete to enhance its tensile strength and ductility. This combination of materials, called reinforced concrete, is used in structures like buildings, bridges, and roads.");
  window.alert("Reinforcement in concrete involves embedding steel bars, known as rebar, or mesh within the concrete to enhance its tensile strength and ductility. This combination of materials, called reinforced concrete, is used in structures like buildings, bridges, and roads.");
}

else if (message.includes('what is a foundation in construction')) {
  speak("A foundation is the lowest part of a building or structure, designed to transfer the load of the structure to the ground. Foundations can be shallow (like spread footings) or deep (like piles) and are essential for structural stability.");
  window.alert("A foundation is the lowest part of a building or structure, designed to transfer the load of the structure to the ground. Foundations can be shallow (like spread footings) or deep (like piles) and are essential for structural stability.");
}

else if (message.includes('what is a beam in construction')) {
  speak("A beam is a structural element that primarily resists loads applied laterally to the beam's axis. Its main function is to support the weight and distribute loads to the columns or walls. Beams can be made of materials like steel, concrete, or wood.");
  window.alert("A beam is a structural element that primarily resists loads applied laterally to the beam's axis. Its main function is to support the weight and distribute loads to the columns or walls. Beams can be made of materials like steel, concrete, or wood.");
}

else if (message.includes('what is a column in construction')) {
  speak("A column is a vertical structural element that primarily carries compressive loads. Columns are crucial in supporting beams and slabs and transferring the loads from the structure to the foundation. They can be made of concrete, steel, or wood.");
  window.alert("A column is a vertical structural element that primarily carries compressive loads. Columns are crucial in supporting beams and slabs and transferring the loads from the structure to the foundation. They can be made of concrete, steel, or wood.");
}

else if (message.includes('what is a slab in construction')) {
  speak("A slab is a flat, horizontal structural element, typically made of reinforced concrete, that forms floors and ceilings in buildings. Slabs distribute loads and provide structural support to the building framework.");
  window.alert("A slab is a flat, horizontal structural element, typically made of reinforced concrete, that forms floors and ceilings in buildings. Slabs distribute loads and provide structural support to the building framework.");
}

else if (message.includes('what is a retaining wall')) {
  speak("A retaining wall is a structure designed to hold back soil or rock from a building, structure, or area. Retaining walls prevent erosion and provide support for vertical or near-vertical grade changes. They are commonly used in landscaping and construction.");
  window.alert("A retaining wall is a structure designed to hold back soil or rock from a building, structure, or area. Retaining walls prevent erosion and provide support for vertical or near-vertical grade changes. They are commonly used in landscaping and construction.");
}

else if (message.includes('what is a bridge in civil engineering')) {
  speak("A bridge is a structure built to span physical obstacles like rivers, valleys, or roads, providing passage for vehicles, pedestrians, or trains. Bridges can be constructed from various materials, including steel, concrete, and wood, and come in different designs, such as beam, arch, and suspension bridges.");
  window.alert("A bridge is a structure built to span physical obstacles like rivers, valleys, or roads, providing passage for vehicles, pedestrians, or trains. Bridges can be constructed from various materials, including steel, concrete, and wood, and come in different designs, such as beam, arch, and suspension bridges.");
}

else if (message.includes('what is a dam in civil engineering')) {
  speak("A dam is a barrier constructed across a watercourse to control the flow or raise the level of water. Dams are used for purposes such as water supply, irrigation, flood control, and hydroelectric power generation.");
  window.alert("A dam is a barrier constructed across a watercourse to control the flow or raise the level of water. Dams are used for purposes such as water supply, irrigation, flood control, and hydroelectric power generation.");
}

else if (message.includes('what is a pavement in civil engineering')) {
  speak("Pavement is the durable surface material laid down on an area intended for vehicular or foot traffic. It includes materials like asphalt, concrete, and paving stones, and is used in roads, driveways, walkways, and parking lots.");
  window.alert("Pavement is the durable surface material laid down on an area intended for vehicular or foot traffic. It includes materials like asphalt, concrete, and paving stones, and is used in roads, driveways, walkways, and parking lots.");
}

else if (message.includes('what is a cantilever in construction')) {
  speak("A cantilever is a beam or structure that is anchored at one end and extends horizontally beyond its support, free to bend under a load. Cantilevers are used in bridges, balconies, and overhanging structures to provide support without external bracing.");
  window.alert("A cantilever is a beam or structure that is anchored at one end and extends horizontally beyond its support, free to bend under a load. Cantilevers are used in bridges, balconies, and overhanging structures to provide support without external bracing.");
}

else if (message.includes('what is load bearing wall')) {
  speak("A load-bearing wall is a wall that supports the weight of the structure above it, including floors, roofs, and other loads. Removing or altering a load-bearing wall requires careful structural assessment to prevent collapse.");
  window.alert("A load-bearing wall is a wall that supports the weight of the structure above it, including floors, roofs, and other loads. Removing or altering a load-bearing wall requires careful structural assessment to prevent collapse.");
}
else if (message.includes('what is a truss in civil engineering')) {
  speak("A truss is a framework of triangular elements used to support roofs, bridges, and other structures. Trusses are designed to distribute loads efficiently and provide stability and strength over large spans.");
  window.alert("A truss is a framework of triangular elements used to support roofs, bridges, and other structures. Trusses are designed to distribute loads efficiently and provide stability and strength over large spans.");
}

else if (message.includes('what is a surveyor in construction')) {
  speak("A surveyor is a professional who measures and maps land areas to determine property boundaries, topography, and other features. Surveyors provide essential data for construction, land development, and civil engineering projects.");
  window.alert("A surveyor is a professional who measures and maps land areas to determine property boundaries, topography, and other features. Surveyors provide essential data for construction, land development, and civil engineering projects.");
}

else if (message.includes('what is a structural engineer')) {
  speak("A structural engineer is a civil engineer who specializes in the design and analysis of structures that support or resist loads. They ensure that buildings, bridges, and other structures are safe, stable, and compliant with building codes and regulations.");
  window.alert("A structural engineer is a civil engineer who specializes in the design and analysis of structures that support or resist loads. They ensure that buildings, bridges, and other structures are safe, stable, and compliant with building codes and regulations.");
}

else if (message.includes('what is geotechnical engineering')) {
  speak("Geotechnical engineering is a branch of civil engineering that focuses on the behavior of earth materials and their interaction with structures. Geotechnical engineers design foundations, retaining walls, and other structures involving soil and rock mechanics.");
  window.alert("Geotechnical engineering is a branch of civil engineering that focuses on the behavior of earth materials and their interaction with structures. Geotechnical engineers design foundations, retaining walls, and other structures involving soil and rock mechanics.");
}

else if (message.includes('what is a water treatment plant')) {
  speak("A water treatment plant is a facility designed to improve the quality of water by removing contaminants, making it safe for drinking and other uses. Treatment processes include filtration, sedimentation, and disinfection.");
  window.alert("A water treatment plant is a facility designed to improve the quality of water by removing contaminants, making it safe for drinking and other uses. Treatment processes include filtration, sedimentation, and disinfection.");
}

else if (message.includes('what is a wastewater treatment plant')) {
  speak("A wastewater treatment plant is a facility that treats sewage and industrial wastewater to remove pollutants before releasing the treated water back into the environment. Treatment processes include primary, secondary, and tertiary treatments to ensure water quality.");
  window.alert("A wastewater treatment plant is a facility that treats sewage and industrial wastewater to remove pollutants before releasing the treated water back into the environment. Treatment processes include primary, secondary, and tertiary treatments to ensure water quality.");
}

else if (message.includes('what is sustainable construction')) {
  speak("Sustainable construction involves designing and building structures using environmentally responsible and resource-efficient methods. It includes practices like using renewable materials, energy-efficient designs, and reducing waste and pollution.");
  window.alert("Sustainable construction involves designing and building structures using environmentally responsible and resource-efficient methods. It includes practices like using renewable materials, energy-efficient designs, and reducing waste and pollution.");
}

else if (message.includes('what is a green building')) {
  speak("A green building is designed and constructed to minimize environmental impact and enhance the health and well-being of its occupants. Features include energy efficiency, water conservation, use of sustainable materials, and improved indoor air quality.");
  window.alert("A green building is designed and constructed to minimize environmental impact and enhance the health and well-being of its occupants. Features include energy efficiency, water conservation, use of sustainable materials, and improved indoor air quality.");
}

else if (message.includes('what is a construction project manager')) {
  speak("A construction project manager oversees the planning, coordination, and execution of construction projects. They ensure projects are completed on time, within budget, and to the required quality standards, managing resources, schedules, and stakeholders.");
  window.alert("A construction project manager oversees the planning, coordination, and execution of construction projects. They ensure projects are completed on time, within budget, and to the required quality standards, managing resources, schedules, and stakeholders.");
}

else if (message.includes('what is a building code')) {
  speak("A building code is a set of regulations that specify the standards for construction and safety of buildings. Building codes ensure structures are safe, accessible, and energy-efficient, covering aspects like structural integrity, fire safety, and electrical systems.");
  window.alert("A building code is a set of regulations that specify the standards for construction and safety of buildings. Building codes ensure structures are safe, accessible, and energy-efficient, covering aspects like structural integrity, fire safety, and electrical systems.");
}

else if (message.includes('what is a seismic design')) {
  speak("Seismic design involves creating structures that can withstand the forces generated by earthquakes. It includes designing buildings, bridges, and other infrastructure to resist seismic loads, prevent collapse, and minimize damage during an earthquake.");
  window.alert("Seismic design involves creating structures that can withstand the forces generated by earthquakes. It includes designing buildings, bridges, and other infrastructure to resist seismic loads, prevent collapse, and minimize damage during an earthquake.");
}

else if (message.includes('what is a drainage system')) {
  speak("A drainage system is a network of pipes, channels, and other structures designed to manage and direct water flow away from buildings, roads, and other areas. Effective drainage prevents flooding, erosion, and water damage.");
  window.alert("A drainage system is a network of pipes, channels, and other structures designed to manage and direct water flow away from buildings, roads, and other areas. Effective drainage prevents flooding, erosion, and water damage.");
}
else if (message.includes('what is a HVAC system')) {
  speak("An HVAC system, which stands for Heating, Ventilation, and Air Conditioning, is designed to control the indoor climate by regulating temperature, humidity, and air quality. HVAC systems are essential for comfort and health in residential, commercial, and industrial buildings.");
  window.alert("An HVAC system, which stands for Heating, Ventilation, and Air Conditioning, is designed to control the indoor climate by regulating temperature, humidity, and air quality. HVAC systems are essential for comfort and health in residential, commercial, and industrial buildings.");
}

else if (message.includes('what is soil compaction')) {
  speak("Soil compaction is the process of increasing the density of soil by mechanically reducing the air gaps between soil particles. It is used to improve the load-bearing capacity and stability of the soil, which is essential for the foundation of structures, roads, and other construction projects.");
  window.alert("Soil compaction is the process of increasing the density of soil by mechanically reducing the air gaps between soil particles. It is used to improve the load-bearing capacity and stability of the soil, which is essential for the foundation of structures, roads, and other construction projects.");
}

else if (message.includes('what is a grading plan')) {
  speak("A grading plan is a detailed drawing that shows the proposed changes to the terrain of a construction site. It includes information on soil elevation, slopes, and drainage patterns to ensure proper water runoff and site stability.");
  window.alert("A grading plan is a detailed drawing that shows the proposed changes to the terrain of a construction site. It includes information on soil elevation, slopes, and drainage patterns to ensure proper water runoff and site stability.");
}

else if (message.includes('what is a construction joint')) {
  speak("A construction joint is a joint between two consecutive placements of concrete. It allows for continuity in a concrete structure while accommodating movement and changes in the structure. Properly placed construction joints ensure structural integrity and reduce the risk of cracks.");
  window.alert("A construction joint is a joint between two consecutive placements of concrete. It allows for continuity in a concrete structure while accommodating movement and changes in the structure. Properly placed construction joints ensure structural integrity and reduce the risk of cracks.");
}

else if (message.includes('what is prestressed concrete')) {
  speak("Prestressed concrete is a type of concrete in which internal stresses are introduced before it is subjected to external loads. This is achieved by tensioning steel tendons within the concrete, which improves its performance under tension and reduces the likelihood of cracks.");
  window.alert("Prestressed concrete is a type of concrete in which internal stresses are introduced before it is subjected to external loads. This is achieved by tensioning steel tendons within the concrete, which improves its performance under tension and reduces the likelihood of cracks.");
}

else if (message.includes('what is shotcrete')) {
  speak("Shotcrete is a method of applying concrete by spraying it at high velocity onto a surface. It is used for constructing curved structures, repairing existing structures, and in applications where conventional pouring is challenging. Shotcrete can be applied using wet or dry methods.");
  window.alert("Shotcrete is a method of applying concrete by spraying it at high velocity onto a surface. It is used for constructing curved structures, repairing existing structures, and in applications where conventional pouring is challenging. Shotcrete can be applied using wet or dry methods.");
}

else if (message.includes('what is a traffic engineering')) {
  speak("Traffic engineering is the branch of civil engineering that deals with the planning, design, and operation of traffic systems. It aims to ensure the safe and efficient movement of people and goods on roadways through the use of traffic signals, signs, and road markings.");
  window.alert("Traffic engineering is the branch of civil engineering that deals with the planning, design, and operation of traffic systems. It aims to ensure the safe and efficient movement of people and goods on roadways through the use of traffic signals, signs, and road markings.");
}

else if (message.includes('what is a hydrology in civil engineering')) {
  speak("Hydrology in civil engineering involves studying the distribution, movement, and properties of water on Earth. It is crucial for designing water resource projects, such as dams, flood control systems, and irrigation networks, to manage water effectively and sustainably.");
  window.alert("Hydrology in civil engineering involves studying the distribution, movement, and properties of water on Earth. It is crucial for designing water resource projects, such as dams, flood control systems, and irrigation networks, to manage water effectively and sustainably.");
}
else if (message.includes('what is a structural load')) {
  speak("A structural load is any force or combination of forces applied to a structure that it must support or resist. Loads can be static or dynamic and include dead loads (permanent static forces), live loads (temporary dynamic forces), and environmental loads (such as wind, snow, and earthquakes).");
  window.alert("A structural load is any force or combination of forces applied to a structure that it must support or resist. Loads can be static or dynamic and include dead loads (permanent static forces), live loads (temporary dynamic forces), and environmental loads (such as wind, snow, and earthquakes).");
}

else if (message.includes('what is creep in materials')) {
  speak("Creep is the tendency of a material to deform permanently under constant stress over a long period. It is an important consideration in the design of structures subjected to long-term loads, such as bridges, buildings, and pavements, to ensure their durability and performance.");
  window.alert("Creep is the tendency of a material to deform permanently under constant stress over a long period. It is an important consideration in the design of structures subjected to long-term loads, such as bridges, buildings, and pavements, to ensure their durability and performance.");
}

else if (message.includes('what is fatigue in materials')) {
  speak("Fatigue is the weakening or failure of a material caused by repeatedly applied loads. It occurs when a material is subjected to cyclic stresses, which can lead to the initiation and propagation of cracks. Understanding fatigue is essential in designing structures to prevent sudden failures.");
  window.alert("Fatigue is the weakening or failure of a material caused by repeatedly applied loads. It occurs when a material is subjected to cyclic stresses, which can lead to the initiation and propagation of cracks. Understanding fatigue is essential in designing structures to prevent sudden failures.");
}

else if (message.includes('what is a BIM')) {
  speak("BIM, or Building Information Modeling, is a digital representation of the physical and functional characteristics of a building. BIM technology allows for the creation and management of information throughout a building's lifecycle, enhancing collaboration, efficiency, and decision-making in construction projects.");
  window.alert("BIM, or Building Information Modeling, is a digital representation of the physical and functional characteristics of a building. BIM technology allows for the creation and management of information throughout a building's lifecycle, enhancing collaboration, efficiency, and decision-making in construction projects.");
}

else if (message.includes('what is a geosynthetic material')) {
  speak("Geosynthetic materials are synthetic products used in geotechnical engineering applications. They include geotextiles, geomembranes, and geogrids, which are used for soil reinforcement, filtration, drainage, and containment in various construction projects.");
  window.alert("Geosynthetic materials are synthetic products used in geotechnical engineering applications. They include geotextiles, geomembranes, and geogrids, which are used for soil reinforcement, filtration, drainage, and containment in various construction projects.");
}

else if (message.includes('what is tensile strength')) {
  speak("Tensile strength is the maximum amount of tensile (pulling or stretching) stress that a material can withstand before failure. It is a critical property for materials used in construction, as it determines their ability to resist breaking under tension.");
  window.alert("Tensile strength is the maximum amount of tensile (pulling or stretching) stress that a material can withstand before failure. It is a critical property for materials used in construction, as it determines their ability to resist breaking under tension.");
}

else if (message.includes('what is a shear wall')) {
  speak("A shear wall is a structural element used to resist lateral forces, such as wind and seismic loads, acting on a building. Shear walls provide stiffness and strength, helping to prevent excessive movement and potential collapse of the structure.");
  window.alert("A shear wall is a structural element used to resist lateral forces, such as wind and seismic loads, acting on a building. Shear walls provide stiffness and strength, helping to prevent excessive movement and potential collapse of the structure.");
}
else if (message.includes('what is a culvert')) {
  speak("A culvert is a structure that allows water to flow under a road, railway, or other obstruction. It is typically constructed from concrete, metal, or plastic and is used to prevent flooding by channeling water away from the roadway or other infrastructure.");
  window.alert("A culvert is a structure that allows water to flow under a road, railway, or other obstruction. It is typically constructed from concrete, metal, or plastic and is used to prevent flooding by channeling water away from the roadway or other infrastructure.");
}

else if (message.includes('what is a slump test')) {
  speak("A slump test is a method used to measure the consistency and workability of fresh concrete. It involves filling a cone-shaped mold with concrete, removing the mold, and observing the extent to which the concrete 'slumps' or settles. The results help determine the concrete's fluidity and suitability for various applications.");
  window.alert("A slump test is a method used to measure the consistency and workability of fresh concrete. It involves filling a cone-shaped mold with concrete, removing the mold, and observing the extent to which the concrete 'slumps' or settles. The results help determine the concrete's fluidity and suitability for various applications.");
}

else if (message.includes('what is a reinforced concrete beam')) {
  speak("A reinforced concrete beam is a structural element made of concrete with embedded steel reinforcement bars (rebar) to increase its strength and ductility. The combination of concrete and steel allows the beam to resist both compressive and tensile forces effectively.");
  window.alert("A reinforced concrete beam is a structural element made of concrete with embedded steel reinforcement bars (rebar) to increase its strength and ductility. The combination of concrete and steel allows the beam to resist both compressive and tensile forces effectively.");
}

else if (message.includes('what is a gabion')) {
  speak("A gabion is a cage or box filled with rocks, concrete, or other materials, used in civil engineering for erosion control, retaining walls, and other applications. Gabions provide stability and support while allowing water to flow through, reducing pressure and preventing erosion.");
  window.alert("A gabion is a cage or box filled with rocks, concrete, or other materials, used in civil engineering for erosion control, retaining walls, and other applications. Gabions provide stability and support while allowing water to flow through, reducing pressure and preventing erosion.");
}

else if (message.includes('what is a core drill')) {
  speak("A core drill is a drill designed to remove a cylindrical core of material from a surface. It is used in construction and engineering to obtain samples for testing, create openings for utilities, and install anchor bolts or other fixtures.");
  window.alert("A core drill is a drill designed to remove a cylindrical core of material from a surface. It is used in construction and engineering to obtain samples for testing, create openings for utilities, and install anchor bolts or other fixtures.");
}

else if (message.includes('what is a traffic signal control system')) {
  speak("A traffic signal control system is a system designed to manage the flow of traffic at intersections using traffic lights. The system uses sensors, timers, and algorithms to optimize traffic movement, reduce congestion, and enhance safety for vehicles and pedestrians.");
  window.alert("A traffic signal control system is a system designed to manage the flow of traffic at intersections using traffic lights. The system uses sensors, timers, and algorithms to optimize traffic movement, reduce congestion, and enhance safety for vehicles and pedestrians.");
}

else if (message.includes('what is a structural analysis')) {
  speak("Structural analysis is the process of assessing the effects of loads and forces on physical structures. It involves calculating the stresses, strains, and deflections of structures to ensure they can withstand applied loads and remain safe and functional throughout their lifespan.");
  window.alert("Structural analysis is the process of assessing the effects of loads and forces on physical structures. It involves calculating the stresses, strains, and deflections of structures to ensure they can withstand applied loads and remain safe and functional throughout their lifespan.");
}

else if (message.includes('what is a construction estimator')) {
  speak("A construction estimator is a professional who calculates the costs associated with a construction project. This includes materials, labor, equipment, and other expenses. Accurate estimating is crucial for budgeting, bidding, and financial planning in construction projects.");
  window.alert("A construction estimator is a professional who calculates the costs associated with a construction project. This includes materials, labor, equipment, and other expenses. Accurate estimating is crucial for budgeting, bidding, and financial planning in construction projects.");
}

else if (message.includes('what is a construction superintendent')) {
  speak("A construction superintendent is responsible for overseeing the day-to-day operations on a construction site. They manage the construction crew, coordinate tasks, ensure safety compliance, and ensure that the project progresses according to schedule and specifications.");
  window.alert("A construction superintendent is responsible for overseeing the day-to-day operations on a construction site. They manage the construction crew, coordinate tasks, ensure safety compliance, and ensure that the project progresses according to schedule and specifications.");
}

else if (message.includes('what is a masonry in construction')) {
  speak("Masonry is the building of structures from individual units, such as bricks, stones, or concrete blocks, which are often laid and bound together with mortar. Masonry is known for its durability, fire resistance, and aesthetic appeal.");
  window.alert("Masonry is the building of structures from individual units, such as bricks, stones, or concrete blocks, which are often laid and bound together with mortar. Masonry is known for its durability, fire resistance, and aesthetic appeal.");
}

else if (message.includes('what is a construction blueprint')) {
  speak("A construction blueprint is a detailed architectural drawing that outlines the design, dimensions, and specifications of a building or structure. Blueprints are used by builders, contractors, and engineers to guide the construction process and ensure accuracy and consistency.");
  window.alert("A construction blueprint is a detailed architectural drawing that outlines the design, dimensions, and specifications of a building or structure. Blueprints are used by builders, contractors, and engineers to guide the construction process and ensure accuracy and consistency.");
}
else if (message.includes('what is a site plan')) {
  speak("A site plan is a detailed drawing that shows the layout of a construction site, including the placement of buildings, utilities, landscaping, and other features. It provides an overview of the entire site and helps in planning and coordinating construction activities.");
  window.alert("A site plan is a detailed drawing that shows the layout of a construction site, including the placement of buildings, utilities, landscaping, and other features. It provides an overview of the entire site and helps in planning and coordinating construction activities.");
}

else if (message.includes('what is structural steel')) {
  speak("Structural steel is a category of steel used for making construction materials in a variety of shapes. It is used in buildings, bridges, and other structures due to its high strength, durability, and flexibility. Common shapes include I-beams, H-beams, and T-sections.");
  window.alert("Structural steel is a category of steel used for making construction materials in a variety of shapes. It is used in buildings, bridges, and other structures due to its high strength, durability, and flexibility. Common shapes include I-beams, H-beams, and T-sections.");
}

else if (message.includes('what is a site engineer')) {
  speak("A site engineer is a professional responsible for the technical aspects of a construction project on-site. They ensure that construction activities comply with the design, specifications, and quality standards, and they coordinate with other project team members to resolve technical issues.");
  window.alert("A site engineer is a professional responsible for the technical aspects of a construction project on-site. They ensure that construction activities comply with the design, specifications, and quality standards, and they coordinate with other project team members to resolve technical issues.");
}

else if (message.includes('what is a diaphragm in construction')) {
  speak("A diaphragm in construction is a structural element, typically a horizontal slab, that transfers lateral loads to the vertical resisting elements of a building, such as shear walls or frames. Diaphragms are crucial in distributing seismic or wind loads across the structure.");
  window.alert("A diaphragm in construction is a structural element, typically a horizontal slab, that transfers lateral loads to the vertical resisting elements of a building, such as shear walls or frames. Diaphragms are crucial in distributing seismic or wind loads across the structure.");
}

else if (message.includes('what is a soffit in construction')) {
  speak("A soffit is the underside of any construction element, such as an arch, balcony, or overhanging eave. In buildings, soffits are often used to conceal structural elements and provide a finished appearance to the ceiling or exterior overhangs.");
  window.alert("A soffit is the underside of any construction element, such as an arch, balcony, or overhanging eave. In buildings, soffits are often used to conceal structural elements and provide a finished appearance to the ceiling or exterior overhangs.");
}

else if (message.includes('what is a lintel in construction')) {
  speak("A lintel is a horizontal support beam placed above doors, windows, or other openings in a structure. Lintels are used to carry the load of the wall above the opening and distribute it to the sides, preventing structural failure.");
  window.alert("A lintel is a horizontal support beam placed above doors, windows, or other openings in a structure. Lintels are used to carry the load of the wall above the opening and distribute it to the sides, preventing structural failure.");
}

else if (message.includes('what is a cavity wall')) {
  speak("A cavity wall is a type of wall construction consisting of two separate walls, or 'leaves,' with a gap or cavity between them. The cavity provides insulation and prevents moisture from penetrating the inner leaf, improving thermal performance and reducing dampness.");
  window.alert("A cavity wall is a type of wall construction consisting of two separate walls, or 'leaves,' with a gap or cavity between them. The cavity provides insulation and prevents moisture from penetrating the inner leaf, improving thermal performance and reducing dampness.");
}

else if (message.includes('what is a parapet wall')) {
  speak("A parapet wall is a low wall extending above the roofline, balcony, or terrace. It provides safety by preventing falls, and can also serve as a barrier against wind and fire. Parapets are often used for aesthetic purposes as well.");
  window.alert("A parapet wall is a low wall extending above the roofline, balcony, or terrace. It provides safety by preventing falls, and can also serve as a barrier against wind and fire. Parapets are often used for aesthetic purposes as well.");
}

else if (message.includes('what is a plinth in construction')) {
  speak("A plinth is the base or platform upon which a structure or building rests. It elevates the building above ground level, protecting it from moisture and providing a level surface for construction. Plinths can also be decorative elements in architecture.");
  window.alert("A plinth is the base or platform upon which a structure or building rests. It elevates the building above ground level, protecting it from moisture and providing a level surface for construction. Plinths can also be decorative elements in architecture.");
}

else if (message.includes('what is a punch list in construction')) {
  speak("A punch list is a document prepared near the end of a construction project listing incomplete or unsatisfactory items that need to be addressed before final project acceptance. It ensures all aspects of the work meet the required standards and specifications.");
  window.alert("A punch list is a document prepared near the end of a construction project listing incomplete or unsatisfactory items that need to be addressed before final project acceptance. It ensures all aspects of the work meet the required standards and specifications.");
}

else if (message.includes('what is a change order in construction')) {
  speak("A change order is a formal document issued to modify the original construction contract. It outlines changes to the scope of work, project schedule, or costs, and must be agreed upon by both the contractor and the client before implementation.");
  window.alert("A change order is a formal document issued to modify the original construction contract. It outlines changes to the scope of work, project schedule, or costs, and must be agreed upon by both the contractor and the client before implementation.");
}

else if (message.includes('what is thermal insulation')) {
  speak("Thermal insulation is the process of reducing heat transfer between objects in thermal contact or within the range of radiative influence. Materials like fiberglass, foam, and reflective coatings are used in buildings to maintain temperature and improve energy efficiency.");
  window.alert("Thermal insulation is the process of reducing heat transfer between objects in thermal contact or within the range of radiative influence. Materials like fiberglass, foam, and reflective coatings are used in buildings to maintain temperature and improve energy efficiency.");
}
else if (message.includes('what is a load path in construction')) {
  speak("A load path is the direction in which loads travel through a structure to the ground. Understanding load paths is crucial in structural engineering to ensure that all forces are properly transferred through structural elements without causing failure.");
}

else if (message.includes('what is a bearing capacity of soil')) {
  speak("The bearing capacity of soil is the maximum load per unit area that the ground can support without experiencing settlement or failure. It is a critical factor in foundation design, ensuring the structure's stability and safety.");
}

else if (message.includes('what is a slump flow test')) {
  speak("A slump flow test is a method used to assess the flowability and consistency of self-compacting concrete. Unlike the traditional slump test, it measures the spread of the concrete after the slump cone is lifted, indicating its ability to flow and fill formwork without segregation.");
}

else if (message.includes('what is shot peening')) {
  speak("Shot peening is a surface treatment process where small spherical media, called shots, are blasted at a material to induce compressive stresses on its surface. This improves the material's fatigue resistance, strength, and resistance to stress corrosion cracking.");
}

else if (message.includes('what is a construction punch list')) {
  speak("A construction punch list is a document that outlines work that does not conform to the contract specifications and needs to be completed or corrected before the final project handover. It includes minor defects, incomplete work, and other necessary adjustments.");
}

else if (message.includes('what is a construction contingency')) {
  speak("A construction contingency is a budgetary reserve set aside to cover unexpected costs or changes in a construction project. It helps manage financial risk by providing funds for unforeseen circumstances, such as design changes, site conditions, or material price fluctuations.");
}

else if (message.includes('what is a formwork in construction')) {
  speak("Formwork is a temporary mold into which concrete is poured to shape and support it while it hardens. It can be made from materials like wood, metal, or plastic, and is essential in creating the desired structural components, such as beams, columns, and slabs.");
}

else if (message.includes('what is a caisson in construction')) {
  speak("A caisson is a watertight structure used in underwater construction to provide a dry work environment. It is commonly used in the construction of bridge piers, underwater tunnels, and other structures where water needs to be excluded from the work area.");
}

else if (message.includes('what is a retaining ring')) {
  speak("A retaining ring, also known as a circlip, is a fastener that holds components or assemblies onto a shaft or in a housing/bore when installed in a groove. It ensures that parts stay in place and do not shift or disassemble during operation.");
}

else if (message.includes('what is a tieback in construction')) {
  speak("A tieback is a structural element used to reinforce retaining walls and slopes by anchoring them to stable ground or rock. Tiebacks provide additional stability and prevent the movement of the wall or slope by transferring load to a deeper, more stable soil or rock layer.");
}

else if (message.includes('what is a live load in construction')) {
  speak("A live load refers to temporary or movable forces that can change over time, such as people, furniture, vehicles, and wind. Live loads are considered in the design and analysis of structures to ensure they can safely support varying weights and forces.");
}

else if (message.includes('what is a dead load in construction')) {
  speak("A dead load is the permanent, static weight of a structure, including the weight of the building materials, fixtures, and other permanent elements. Dead loads are calculated to ensure that the structure can support its own weight in addition to other loads.");
}

else if (message.includes('what is a construction claim')) {
  speak("A construction claim is a formal request for additional time or compensation due to changes, delays, or unforeseen issues during a construction project. Claims are typically submitted by contractors to the project owner and must be resolved to keep the project on track.");
}

else if (message.includes('what is seismic retrofitting')) {
  speak("Seismic retrofitting involves strengthening existing structures to make them more resistant to seismic activity, ground motion, or soil failure due to earthquakes. Techniques include adding bracing, reinforcing walls, and improving the foundation to enhance the building's resilience.");
}

else if (message.includes('what is a construction milestone')) {
  speak("A construction milestone is a significant point or event in the project timeline that marks the completion of a major phase or task. Milestones help track progress, ensure project objectives are being met, and facilitate coordination among project stakeholders.");
}

else if (message.includes('what is a construction punch list inspection')) {
  speak("A construction punch list inspection is a walkthrough conducted near the end of a project to identify items that need to be completed or corrected before final acceptance. The inspection ensures all work meets the contract specifications and quality standards.");
}

else if (message.includes('what is a construction closeout')) {
  speak("Construction closeout is the process of completing all contract requirements, finalizing documentation, and handing over the project to the owner. It includes obtaining occupancy permits, final inspections, and ensuring all aspects of the project are completed to the agreed standards.");
}
else if (message.includes('what is a bearing wall in construction')) {
  speak("A bearing wall, also known as a load-bearing wall, is a structural element that supports the weight of a building or other structure above it. It transfers loads from the roof, floors, and other components to the foundation, ensuring the stability and integrity of the structure.");
}
else if (message.includes('what is a retaining structure in civil engineering')) {
  speak("A retaining structure is a built structure designed to hold back soil, rock, or water. Retaining walls, bulkheads, and embankments are examples of retaining structures used in civil engineering to prevent erosion, manage slopes, and create usable land areas.");
}

else if (message.includes('what is a flood control system')) {
  speak("A flood control system is a network of structures, channels, and other measures designed to mitigate the risk of flooding by controlling the flow of water during heavy rainfall or river overflow. Flood control systems include levees, dams, dikes, and stormwater management facilities.");
}

else if (message.includes('what is a reinforced soil structure')) {
  speak("A reinforced soil structure is a type of earth retaining system that uses reinforcement materials, such as geogrids or geotextiles, to stabilize soil and resist lateral pressures. Reinforced soil structures are commonly used in retaining walls, slope stabilization, and bridge abutments.");
}

else if (message.includes('what is a piling in construction')) {
  speak("Piling in construction refers to the driving or drilling of long, slender structural elements, called piles, into the ground to provide support for buildings, bridges, and other structures. Piles transfer the structural loads from the superstructure to deeper, more stable layers of soil or rock.");
}

else if (message.includes('what is a road pavement')) {
  speak("Road pavement refers to the durable surface layer constructed on roads to withstand vehicular traffic and provide a smooth and safe driving surface. Pavement materials include asphalt concrete, concrete, and various types of bituminous mixes, tailored to the specific requirements of the road.");
}

else if (message.includes('what is a road base')) {
  speak("A road base is the layer of material placed directly on the subgrade, forming the foundation for the road pavement. It provides support, stability, and drainage for the pavement structure and distributes loads to prevent deformation and rutting.");
}

else if (message.includes('what is a subgrade in road construction')) {
  speak("The subgrade in road construction refers to the natural or prepared ground surface on which the road pavement is built. It serves as the foundation for the road structure and must be properly compacted, graded, and drained to support the pavement and withstand traffic loads.");
}

else if (message.includes('what is a geogrid')) {
  speak("A geogrid is a geosynthetic material used to reinforce soil, rock, or other materials in civil engineering applications. Geogrids typically consist of a grid-like structure made of polymers, fiberglass, or steel and are used to improve soil stability, prevent erosion, and enhance load-bearing capacity.");
}

else if (message.includes('what is a geotextile')) {
  speak("A geotextile is a permeable textile material used in civil engineering and construction projects. Geotextiles are commonly made from synthetic fibers and are used for filtration, drainage, separation, reinforcement, and erosion control in soil and rock applications.");
}

else if (message.includes('what is a geopolymer concrete')) {
  speak("Geopolymer concrete is a type of concrete made from alkali-activated materials rather than Portland cement. It offers advantages such as reduced carbon footprint, higher durability, and resistance to corrosion and fire, making it an environmentally friendly alternative to traditional concrete.");
}

else if (message.includes('what is a prefabricated bridge')) {
  speak("A prefabricated bridge is a bridge structure manufactured off-site and transported to the construction site for assembly. Prefabricated bridges offer advantages such as shorter construction time, reduced traffic disruption, and improved quality control compared to conventional bridge construction methods.");
}

else if (message.includes('what is a flyover in transportation engineering')) {
  speak("A flyover, also known as an overpass or grade separation, is a bridge structure that carries one road or railway over another to eliminate the need for traffic signals or level crossings. Flyovers improve traffic flow, safety, and capacity by separating conflicting traffic streams.");
}

else if (message.includes('what is a tunnel boring machine (TBM)')) {
  speak("A tunnel boring machine (TBM) is a large, specialized machine used to excavate tunnels in rock or soil. TBMs use cutting tools and hydraulic pressure to bore through the ground while simultaneously installing tunnel support systems, such as concrete linings or steel segments.");
}

else if (message.includes('what is a slope stabilization technique')) {
  speak("A slope stabilization technique is a method used to prevent or mitigate slope failure and erosion in natural or engineered slopes. Techniques include retaining walls, soil nails, rock bolts, vegetation, geotextiles, and drainage systems, designed to stabilize slopes and reduce the risk of landslides.");
}

else if (message.includes('what is a stormwater management system')) {
  speak("A stormwater management system is a collection of infrastructure and practices designed to control and treat stormwater runoff to prevent flooding, erosion, and water pollution. Stormwater management systems include retention ponds, infiltration basins, green roofs, and permeable pavements.");
}
else if (message.includes('what is ohm’s law')) {
  speak("Ohm's law states that the current flowing through a conductor between two points is directly proportional to the voltage across the two points, provided the temperature remains constant. Mathematically, it is expressed as I = V / R, where I is the current in amperes (A), V is the voltage in volts (V), and R is the resistance in ohms (Ω).");
}

else if (message.includes('what is a capacitor')) {
  speak("A capacitor is an electronic component that stores electrical energy in an electric field. It consists of two conductive plates separated by an insulating material called a dielectric. Capacitors are used in circuits for energy storage, filtering, coupling, and many other applications.");
}

else if (message.includes('what is a transistor')) {
  speak("A transistor is a semiconductor device used to amplify or switch electronic signals and electrical power. It has three terminals: the emitter, the base, and the collector. Transistors are fundamental building blocks of modern electronic circuits and are used in amplifiers, oscillators, digital logic, and more.");
}

else if (message.includes('what is alternating current (AC)')) {
  speak("Alternating current (AC) is an electric current that reverses direction periodically. In AC circuits, the flow of electric charge periodically changes direction, typically following a sine wave pattern. AC is the standard form of electricity used to power homes, businesses, and most electrical appliances.");
}

else if (message.includes('what is direct current (DC)')) {
  speak("Direct current (DC) is an electric current that flows consistently in one direction. Unlike alternating current (AC), which periodically changes direction, DC maintains a constant polarity. Batteries, solar cells, and rectifiers are common sources of DC power.");
}

else if (message.includes('what is a transformer')) {
  speak("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It consists of two or more coils of wire, called windings, coupled by a magnetic core. Transformers are used to step up or step down voltage levels in AC power transmission and distribution.");
}

else if (message.includes('what is a diode')) {
  speak("A diode is a semiconductor device with two terminals that allows current to flow in one direction while blocking it in the opposite direction. Diodes are commonly used as rectifiers to convert AC to DC, as voltage regulators, and in signal demodulation and switching applications.");
}

else if (message.includes('what is a resistor')) {
  speak("A resistor is a passive two-terminal electrical component that limits the flow of electric current. Resistors are used to control the amount of current in a circuit, reduce voltage levels, divide voltages, and dissipate heat. They are characterized by their resistance value in ohms (Ω).");
}

else if (message.includes('what is a semiconductor')) {
  speak("A semiconductor is a material with electrical conductivity between that of a conductor and an insulator. Semiconductors can be used to control the flow of electrical current and are the foundation of modern electronics. Silicon and germanium are common semiconductor materials.");
}

else if (message.includes('what is a printed circuit board (PCB)')) {
  speak("A printed circuit board (PCB) is a flat board made of non-conductive material, such as fiberglass or epoxy, with thin layers of conductive copper traces printed or etched onto its surface. PCBs provide mechanical support and electrical connections for electronic components in circuits.");
}

else if (message.includes('what is a microcontroller')) {
  speak("A microcontroller is a small computer on a single integrated circuit containing a processor core, memory, and programmable input/output peripherals. Microcontrollers are used in embedded systems to control various devices and systems, such as appliances, automotive systems, and industrial automation.");
}

else if (message.includes('what is a digital signal')) {
  speak("A digital signal is a discrete, binary representation of information encoded as a sequence of discrete values or symbols. In digital signals, each value represents a distinct state, such as 0 or 1, and can be easily processed and transmitted by digital devices.");
}

else if (message.includes('what is a logic gate')) {
  speak("A logic gate is an electronic device or circuit that performs a logical operation on one or more binary inputs and produces a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR gates, which are the building blocks of digital circuits and computer systems.");
}

else if (message.includes('what is a power supply')) {
  speak("A power supply is an electrical device that converts input voltage from a power source into the correct voltage, current, and frequency required to operate electronic devices and circuits. Power supplies may be linear or switched-mode and can provide AC or DC output.");
}

else if (message.includes('what is an integrated circuit (IC)')) {
  speak("An integrated circuit (IC), also known as a chip or microchip, is a miniaturized electronic circuit consisting of semiconductor devices and passive components fabricated on a single semiconductor wafer or chip. ICs are the backbone of modern electronics, enabling the creation of complex electronic systems in small packages.");
}
else if (message.includes('what is a flip-flop')) {
  speak("A flip-flop is a digital logic circuit that stores binary data in the form of a state. It has two stable states, typically represented as 0 and 1, and is used for data storage, transfer, and sequential logic operations in digital systems like computers, counters, and registers.");
}

else if (message.includes('what is an electric motor')) {
  speak("An electric motor is a device that converts electrical energy into mechanical energy through electromagnetic interactions. It consists of a rotor, which rotates, and a stator, which generates a rotating magnetic field. Electric motors are used in various applications, including industrial machinery, appliances, and transportation.");
}

else if (message.includes('what is an electric generator')) {
  speak("An electric generator is a device that converts mechanical energy into electrical energy through electromagnetic induction. It typically consists of a rotor, which rotates within a magnetic field, and a stator, which contains conductive coils. Electric generators are used to produce electricity in power plants, vehicles, and portable generators.");
}

else if (message.includes('what is a sensor')) {
  speak("A sensor is a device that detects or measures physical quantities, such as temperature, pressure, light, or motion, and converts them into electrical signals. Sensors are used in a wide range of applications, including automation, automotive systems, medical devices, and environmental monitoring.");
}

else if (message.includes('what is a servo motor')) {
  speak("A servo motor is a type of electric motor that is controlled by a servo mechanism to provide precise control of angular or linear position, velocity, and acceleration. Servo motors are used in robotics, industrial automation, remote control systems, and motion control applications.");
}

else if (message.includes('what is a transmission line')) {
  speak("A transmission line is a specialized cable or conductor used to transmit electrical signals or power from one location to another with minimal loss or distortion. Transmission lines are used in telecommunications, power distribution, and high-speed data transmission systems.");
}

else if (message.includes('what is a superconductor')) {
  speak("A superconductor is a material that exhibits zero electrical resistance and expels magnetic fields when cooled below a critical temperature. Superconductors have unique properties that make them useful in applications such as magnetic levitation, power transmission, and medical imaging.");
}

else if (message.includes('what is electromagnetism')) {
  speak("Electromagnetism is a branch of physics that deals with the study of electromagnetic forces and fields, which arise from the interaction between electric charges and magnetic materials. It encompasses phenomena such as electric fields, magnetic fields, electromagnetic induction, and electromagnetic waves.");
}

else if (message.includes('what is a logic gate')) {
  speak("A logic gate is an elementary building block of digital circuits that performs a Boolean logic operation on one or more binary inputs and produces a single binary output. Common logic gates include AND, OR, NOT, NAND, NOR, XOR, and XNOR gates, which are combined to create complex digital circuits and computer systems.");
}

else if (message.includes('what is an oscillator')) {
  speak("An oscillator is an electronic circuit or device that generates a periodic waveform, such as a sine wave, square wave, or triangle wave. Oscillators are used in numerous applications, including signal generation, clock generation, frequency synthesis, and radio frequency (RF) communication systems.");
}

else if (message.includes('what is a printed circuit board (PCB)')) {
  speak("A printed circuit board (PCB) is a flat board made of non-conductive material, such as fiberglass or epoxy, with thin layers of conductive copper traces printed or etched onto its surface. PCBs provide mechanical support and electrical connections for electronic components in circuits.");
}

else if (message.includes('what is a microcontroller')) {
  speak("A microcontroller is a small computer on a single integrated circuit containing a processor core, memory, and programmable input/output peripherals. Microcontrollers are used in embedded systems to control various devices and systems, such as appliances, automotive systems, and industrial automation.");
}

else if (message.includes('what is a digital signal')) {
  speak("A digital signal is a discrete, binary representation of information encoded as a sequence of discrete values or symbols. In digital signals, each value represents a distinct state, such as 0 or 1, and can be easily processed and transmitted by digital devices.");
}

else if (message.includes('what is a voltage regulator')) {
  speak("A voltage regulator is an electronic circuit or device that maintains a constant output voltage despite variations in input voltage, load currents, or temperature. Voltage regulators are used to stabilize and regulate voltage levels in electronic circuits, ensuring reliable operation of connected devices.");
}

else if (message.includes('what is an inductor')) {
  speak("An inductor is a passive electrical component consisting of a coil of wire wound around a core, typically made of ferromagnetic material. Inductors store energy in the form of a magnetic field and resist changes in current flow. They are commonly used in filters, oscillators, transformers, and signal processing circuits.");
}

else if (message.includes('what is a frequency in electronics')) {
  speak("Frequency in electronics refers to the number of cycles per unit of time of a periodic waveform, usually measured in hertz (Hz). In alternating current (AC) circuits, frequency represents the rate at which the current alternates direction, while in digital systems, it refers to the clock speed or data rate.");
}
else if (message.includes('what is a semiconductor')) {
  speak("A semiconductor is a material with electrical conductivity between that of a conductor and an insulator. Semiconductors can be used to control the flow of electrical current and are the foundation of modern electronics. Silicon and germanium are common semiconductor materials.");
}

else if (message.includes('what is a transformer')) {
  speak("A transformer is an electrical device that transfers electrical energy between two or more circuits through electromagnetic induction. It consists of two or more coils of wire, called windings, coupled by a magnetic core. Transformers are used to step up or step down voltage levels in AC power transmission and distribution.");
}

else if (message.includes('what is a diode')) {
  speak("A diode is a semiconductor device with two terminals that allows current to flow in one direction while blocking it in the opposite direction. Diodes are commonly used as rectifiers to convert AC to DC, as voltage regulators, and in signal demodulation and switching applications.");
}

else if (message.includes('what is a resistor')) {
  speak("A resistor is a passive two-terminal electrical component that limits the flow of electric current. Resistors are used to control the amount of current in a circuit, reduce voltage levels, divide voltages, and dissipate heat. They are characterized by their resistance value in ohms (Ω).");
}

else if (message.includes('what is a capacitor')) {
  speak("A capacitor is an electronic component that stores electrical energy in an electric field. It consists of two conductive plates separated by an insulating material called a dielectric. Capacitors are used in circuits for energy storage, filtering, coupling, and many other applications.");
}

else if (message.includes('what is an operational amplifier (op-amp)')) {
  speak("An operational amplifier (op-amp) is a high-gain electronic voltage amplifier with differential inputs and a single output. Op-amps are widely used in analog electronic circuits for amplification, filtering, signal conditioning, mathematical operations, and many other applications.");
}

else if (message.includes('what is a microcontroller')) {
  speak("A microcontroller is a small computer on a single integrated circuit containing a processor core, memory, and programmable input/output peripherals. Microcontrollers are used in embedded systems to control various devices and systems, such as appliances, automotive systems, and industrial automation.");
}

else if (message.includes('what is digital signal processing (DSP)')) {
  speak("Digital signal processing (DSP) is the mathematical manipulation of digital signals to modify or improve their characteristics. DSP algorithms are used to filter, compress, modulate, demodulate, and analyze digital signals in applications such as audio processing, image processing, telecommunications, and control systems.");
}

else if (message.includes('what is electromagnetic interference (EMI)')) {
  speak("Electromagnetic interference (EMI) is the disturbance generated by electromagnetic radiation from electronic devices that interferes with the operation of other electronic devices or systems. EMI can degrade signal quality, cause data corruption, and disrupt communication and equipment operation.");
}

else if (message.includes('what is radio frequency (RF) engineering')) {
  speak("Radio frequency (RF) engineering is a branch of electrical engineering that deals with the design, analysis, and application of devices and systems operating at radio frequencies. RF engineers work on technologies such as wireless communication, radar, satellite communication, and microwave engineering.");
}
else if (message.includes('what is a gate driver')) {
  speak("A gate driver is a specialized electronic circuit used to control the switching of power semiconductor devices, such as MOSFETs or IGBTs, in high-power applications. Gate drivers provide the necessary voltage and current to turn the power device on and off rapidly, ensuring efficient operation and minimizing switching losses.");
}

else if (message.includes('what is a buck converter')) {
  speak("A buck converter, also known as a step-down converter, is a type of DC-DC converter that efficiently reduces a higher input voltage to a lower output voltage. It operates by rapidly switching a power transistor on and off to control the energy flow through an inductor and capacitor, resulting in regulated output voltage.");
}

else if (message.includes('what is a boost converter')) {
  speak("A boost converter, also known as a step-up converter, is a type of DC-DC converter that increases a lower input voltage to a higher output voltage. It operates by storing energy in an inductor while a transistor is on and releasing it to the load when the transistor is off, resulting in a higher output voltage.");
}

else if (message.includes('what is a flyback converter')) {
  speak("A flyback converter is a type of isolated DC-DC converter that operates by storing energy in a transformer during the transistor's on-time and transferring it to the output during the off-time. Flyback converters are commonly used in low-to-medium power applications, such as power adapters, battery chargers, and LED drivers.");
}

else if (message.includes('what is a full bridge rectifier')) {
  speak("A full bridge rectifier is a type of rectifier circuit used to convert alternating current (AC) into direct current (DC). It consists of four diodes arranged in a bridge configuration, allowing both positive and negative halves of the AC input waveform to be rectified into DC output.");
}

else if (message.includes('what is a half bridge rectifier')) {
  speak("A half bridge rectifier is a type of rectifier circuit used to convert alternating current (AC) into direct current (DC). It consists of two diodes connected in a half bridge configuration, allowing only one half of the AC input waveform to be rectified into DC output.");
}

else if (message.includes('what is a thyristor')) {
  speak("A thyristor is a semiconductor device used to control large amounts of electrical power. It acts as a bistable switch, conducting current only after it is triggered by a gate signal and until the current through the device drops below a certain threshold. Thyristors are used in power control applications such as motor drives, lighting control, and power supply regulation.");
}

else if (message.includes('what is a relay')) {
  speak("A relay is an electromechanical switch used to control the flow of electrical power in a circuit. It consists of a coil of wire that generates a magnetic field when energized, causing a movable armature to switch the contacts between open and closed positions. Relays are used in various applications, including control systems, automation, and power distribution.");
}

else if (message.includes('what is a piezoelectric transducer')) {
  speak("A piezoelectric transducer is a device that converts electrical energy into mechanical vibrations or vice versa using the piezoelectric effect. When an electric field is applied to certain materials, such as quartz or ceramics, they deform or generate an electric charge, making them useful in applications such as sensors, actuators, and ultrasonic devices.");
}

else if (message.includes('what is a multimeter')) {
  speak("A multimeter, also known as a multitester or VOM (volt-ohm-milliammeter), is a handheld electronic measuring instrument used to measure voltage, current, and resistance in electrical circuits. Multimeters may also include additional functions such as continuity testing, diode testing, and capacitance measurement.");
}

else if (message.includes('what is a logic analyzer')) {
  speak("A logic analyzer is an electronic test instrument used to capture and display digital signals in digital circuits. It allows engineers to examine the behavior of digital systems, such as microprocessors, buses, and communication interfaces, by capturing and analyzing the timing and voltage levels of multiple signals simultaneously.");
}

else if (message.includes('what is a signal generator')) {
  speak("A signal generator is an electronic device that produces electronic signals of different types, frequencies, and amplitudes for testing and troubleshooting electronic circuits and systems. Signal generators are used in various applications, including research and development, manufacturing, and educational laboratories.");
}

else if (message.includes('what is an oscilloscope')) {
  speak("An oscilloscope, often abbreviated as 'scope' or 'O-scope,' is a versatile electronic test instrument used to observe and analyze the waveform of electrical signals. It displays voltage signals as a two-dimensional graph, with time represented on the horizontal axis and voltage on the vertical axis.");
}

else if (message.includes('what is a brushless DC motor')) {
  speak("A brushless DC (BLDC) motor is a type of electric motor that operates using direct current (DC) electricity and employs electronic commutation instead of mechanical brushes to control the motor's operation. BLDC motors offer advantages such as higher efficiency, reliability, and durability compared to brushed DC motors, and are used in applications such as electric vehicles, drones, and industrial automation.");
}
else if (message.includes('what is an internal combustion engine')) {
  speak("An internal combustion engine is a heat engine in which the combustion of a fuel occurs with an oxidizer in a combustion chamber. The expansion of high-temperature and high-pressure gases produced by combustion applies direct force to some component of the engine, such as pistons, turbines, or nozzles, generating mechanical work.");
}

else if (message.includes('what is a carburetor')) {
  speak("A carburetor is a device that blends air and fuel for an internal combustion engine. It is essential for the proper functioning of gasoline engines by metering the airflow into the engine and controlling the fuel-air mixture's ratio.");
}

else if (message.includes('what is a fuel injector')) {
  speak("A fuel injector is a component in the fuel injection system of an internal combustion engine that delivers fuel into the combustion chamber. It atomizes the fuel into small droplets and sprays it into the engine's intake manifold or directly into the combustion chamber for efficient mixing with air.");
}

else if (message.includes('what is a turbocharger')) {
  speak("A turbocharger is a forced induction device that increases an internal combustion engine's efficiency and power output by forcing extra compressed air into the combustion chamber. It operates by utilizing the engine's exhaust gases to spin a turbine, which drives a compressor that pressurizes incoming air before it enters the engine.");
}

else if (message.includes('what is a supercharger')) {
  speak("A supercharger is a forced induction device that increases an internal combustion engine's power output by compressing the intake air above atmospheric pressure before it enters the combustion chamber. Unlike turbochargers, which are driven by exhaust gases, superchargers are mechanically driven by a belt or gear connected to the engine's crankshaft.");
}

else if (message.includes('what is a spark plug')) {
  speak("A spark plug is an electrical device that fits into the cylinder head of an internal combustion engine and ignites the compressed fuel-air mixture by an electric spark. It consists of an insulated central electrode surrounded by a grounded metal electrode, and it plays a crucial role in combustion by initiating the ignition process.");
}

else if (message.includes('what is a catalytic converter')) {
  speak("A catalytic converter is an emissions control device installed in the exhaust system of internal combustion engines to reduce harmful pollutants, such as carbon monoxide (CO), nitrogen oxides (NOx), and hydrocarbons (HC), into less harmful substances through catalyzed chemical reactions. It converts toxic gases into less harmful emissions before they are released into the atmosphere.");
}

else if (message.includes('what is a differential')) {
  speak("A differential is a mechanical device that allows a vehicle's wheels to rotate at different speeds while maintaining control and traction. It enables the wheels to spin at different speeds during turns, preventing tire wear and drivetrain damage. Differentials are commonly found in rear-wheel-drive, front-wheel-drive, and all-wheel-drive vehicles.");
}

else if (message.includes('what is an alternator')) {
  speak("An alternator is an electrical generator that converts mechanical energy into electrical energy in the form of alternating current (AC). It is commonly used in vehicles to charge the battery and power the electrical system when the engine is running. Alternators operate by generating electricity through the rotation of a magnetic field within wire coils.");
}

else if (message.includes('what is a radiator')) {
  speak("A radiator is a heat exchanger used to transfer thermal energy from one medium to another for cooling purposes. In vehicles, radiators dissipate heat from the engine coolant by transferring it to the surrounding air. They typically consist of a series of tubes through which coolant flows, surrounded by fins that increase the surface area for heat exchange.");
}

else if (message.includes('what is a transmission')) {
  speak("A transmission is a mechanical device that transmits power from an engine to the wheels of a vehicle. It allows the engine to operate within its optimal speed range while providing variable torque and speed ratios to enable efficient acceleration and cruising. Transmissions can be manual or automatic, and they may have multiple gears for different driving conditions.");
}

else if (message.includes('what is a chassis')) {
  speak("A chassis is the structural framework of a vehicle that supports its components and provides the necessary strength, rigidity, and mounting points for various systems, such as the engine, suspension, steering, and body. It forms the foundation upon which the vehicle's mechanical and electrical systems are built and assembled.");
}

else if (message.includes('what is a suspension system')) {
  speak("A suspension system is a collection of components that connect a vehicle's body to its wheels and manage the vehicle's ride quality, handling, and stability. It includes springs, shock absorbers, control arms, bushings, and other components that absorb road shocks, maintain tire contact with the road, and control vehicle motion during acceleration, braking, and cornering.");
}

else if (message.includes('what is an airbag')) {
  speak("An airbag is a safety device installed in vehicles to protect occupants during a collision by rapidly inflating with air to cushion impact forces and reduce injury severity. Airbags are typically located in the steering wheel, dashboard, side panels, and seat belts, and they deploy automatically when sensors detect a collision or rapid deceleration.");
}
else if (message.includes('what is a throttle body')) {
  speak("A throttle body is a part of the air intake system in an internal combustion engine that controls the amount of air entering the engine. It contains a butterfly valve that opens and closes in response to driver input, regulating airflow and engine power output. Throttle bodies can be manually operated or electronically controlled by the engine management system.");
}

else if (message.includes('what is a camshaft')) {
  speak("A camshaft is a rotating shaft in an internal combustion engine that operates the engine's intake and exhaust valves. It contains lobes or cams that push against the valves to open and close them at precise times during the engine's four-stroke cycle. Camshafts are driven by the engine's crankshaft via timing belts, chains, or gears.");
}

else if (message.includes('what is a crankshaft')) {
  speak("A crankshaft is a mechanical component in an internal combustion engine that converts reciprocating motion into rotational motion. It receives power from the engine's pistons via connecting rods and transfers it to the transmission or drivetrain to propel the vehicle. Crankshafts typically have offset crankpins that create the engine's firing order and smooth out power delivery.");
}

else if (message.includes('what is a clutch')) {
  speak("A clutch is a mechanical device in vehicles with manual transmissions that engages and disengages the engine from the transmission to change gears or come to a stop without stalling the engine. It consists of a friction plate (clutch disc) sandwiched between a flywheel and pressure plate, operated by a clutch pedal through a linkage or hydraulic system.");
}

else if (message.includes('what is a differential')) {
  speak("A differential is a mechanical device that allows a vehicle's wheels to rotate at different speeds while maintaining control and traction. It enables the wheels to spin at different speeds during turns, preventing tire wear and drivetrain damage. Differentials are commonly found in rear-wheel-drive, front-wheel-drive, and all-wheel-drive vehicles.");
}

else if (message.includes('what is a timing belt')) {
  speak("A timing belt, also known as a cam belt or timing chain, is a toothed belt or chain that synchronizes the rotation of the engine's camshaft(s) and crankshaft, ensuring proper valve timing and engine operation. It is a critical component in interference engines, where the pistons and valves occupy the same space, preventing them from colliding during operation.");
}

else if (message.includes('what is an electronic control unit (ECU)')) {
  speak("An electronic control unit (ECU) is a computerized control module in vehicles that manages and regulates various engine and vehicle functions. It receives input from sensors throughout the vehicle and adjusts engine parameters such as fuel injection, ignition timing, throttle position, and emissions control to optimize performance, efficiency, and emissions.");
}

else if (message.includes('what is a fuel pump')) {
  speak("A fuel pump is an electrical or mechanical device in vehicles that delivers fuel from the fuel tank to the engine's fuel injectors or carburetor. It maintains the required fuel pressure and flow rate to ensure proper engine operation under various driving conditions. Fuel pumps can be located inside the fuel tank (in-tank) or externally (external).");
}

else if (message.includes('what is a turbocharger')) {
  speak("A turbocharger is a forced induction device that increases an internal combustion engine's efficiency and power output by forcing extra compressed air into the combustion chamber. It operates by utilizing the engine's exhaust gases to spin a turbine, which drives a compressor that pressurizes incoming air before it enters the engine.");
}

else if (message.includes('what is a supercharger')) {
  speak("A supercharger is a forced induction device that increases an internal combustion engine's power output by compressing the intake air above atmospheric pressure before it enters the combustion chamber. Unlike turbochargers, which are driven by exhaust gases, superchargers are mechanically driven by a belt or gear connected to the engine's crankshaft.");
}

else if (message.includes('what is a catalytic converter')) {
  speak("A catalytic converter is an emissions control device installed in the exhaust system of internal combustion engines to reduce harmful pollutants, such as carbon monoxide (CO), nitrogen oxides (NOx), and hydrocarbons (HC), into less harmful substances through catalyzed chemical reactions. It converts toxic gases into less harmful emissions before they are released into the atmosphere.");
}

else if (message.includes('what is a muffler')) {
  speak("A muffler, also known as a silencer, is a component of the exhaust system in vehicles that reduces noise produced by the engine's exhaust gases. It consists of chambers and baffles that attenuate sound waves by reflecting, absorbing, and canceling out noise before it exits the tailpipe. Mufflers also play a role in reducing exhaust back pressure and improving engine performance.");
}

else if (message.includes('what is an air filter')) {
  speak("An air filter is a component in the engine intake system that removes contaminants, such as dust, dirt, pollen, and debris, from the incoming air before it enters the engine's combustion chambers. Clean air filters are essential for maintaining optimal engine performance, fuel efficiency, and longevity by preventing damage from abrasive particles and ensuring proper air-fuel mixture.");
}

else if (message.includes('what is an oil filter')) {
  speak("An oil filter is a component in the lubrication system of an internal combustion engine that removes contaminants, such as dirt, metal particles, and sludge, from the engine oil. It helps maintain clean oil and prevents abrasive particles from damaging engine components, such as bearings, pistons, and cylinders, thereby extending engine life and reliability.");
}
else if (message.includes('what is a powertrain control module (PCM)')) {
  speak("A powertrain control module (PCM), also known as an engine control module (ECM) or engine control unit (ECU), is a computerized control unit in vehicles that manages and regulates the operation of the engine and transmission. It receives input from sensors throughout the vehicle and adjusts engine and transmission parameters to optimize performance, efficiency, and emissions.");
}

else if (message.includes('what is an exhaust system')) {
  speak("An exhaust system is a series of components in vehicles that removes combustion gases from the engine's cylinders and expels them into the atmosphere. It includes exhaust manifolds, catalytic converters, mufflers, resonators, and tailpipes, all designed to reduce noise, control emissions, and improve engine performance.");
}

else if (message.includes('what is a drive shaft')) {
  speak("A drive shaft, also known as a propeller shaft or prop shaft, is a mechanical component in vehicles that transmits torque from the transmission to the differential, transferring power from the engine to the wheels. It consists of a rotating metal shaft with universal joints at each end to accommodate angular misalignment between the transmission and differential.");
}

else if (message.includes('what is an axle')) {
  speak("An axle is a central shaft in vehicles that connects and rotates the wheels, supporting the weight of the vehicle and transmitting driving torque from the differential to the wheels. It may be a solid shaft or a shaft with wheel hubs attached at each end, and it plays a crucial role in vehicle propulsion and steering.");
}

else if (message.includes('what is a steering system')) {
  speak("A steering system is a collection of components in vehicles that allows the driver to control the direction of vehicle movement. It includes components such as the steering wheel, steering column, steering gear, tie rods, and steering knuckles, all working together to transmit steering input from the driver to the wheels and change the vehicle's direction.");
}

else if (message.includes('what is a suspension system')) {
  speak("A suspension system is a collection of components in vehicles that connects the vehicle's body to its wheels and manages ride quality, handling, and stability. It includes components such as springs, shock absorbers, control arms, sway bars, and bushings, all working together to absorb shocks, maintain tire contact with the road, and control vehicle motion during driving.");
}

else if (message.includes('what is a brake system')) {
  speak("A brake system is a collection of components in vehicles that slows down or stops the vehicle by converting kinetic energy into heat through friction. It includes components such as brake calipers, brake pads, brake rotors, brake drums, brake shoes, brake lines, and hydraulic systems, all working together to apply force to the wheels and slow down vehicle motion.");
}

else if (message.includes('what is a chassis')) {
  speak("A chassis is the structural framework of a vehicle that supports its components and provides the necessary strength, rigidity, and mounting points for various systems, such as the engine, suspension, steering, and body. It forms the foundation upon which the vehicle's mechanical and electrical systems are built and assembled.");
}

else if (message.includes('what is a body control module (BCM)')) {
  speak("A body control module (BCM) is a computerized control unit in vehicles that manages and regulates various electrical and electronic systems in the vehicle's body. It receives input from sensors throughout the vehicle and controls functions such as interior lighting, power windows, door locks, climate control, and security systems.");
}

else if (message.includes('what is a fuel tank')) {
  speak("A fuel tank is a container in vehicles that stores fuel, such as gasoline or diesel, for use by the engine. It is typically located at the rear of the vehicle, underneath the body or chassis, and it includes components such as fuel filler necks, fuel pumps, and fuel level sensors to manage fuel storage and delivery.");
}

else if (message.includes('what is a radiator fan')) {
  speak("A radiator fan is an electric fan in vehicles that helps cool the engine by drawing air through the radiator to dissipate heat from the engine coolant. It operates automatically, turning on and off as needed to maintain proper engine temperature, and it plays a crucial role in preventing engine overheating and damage during operation.");
}

else if (message.includes('what is a crankshaft position sensor')) {
  speak("A crankshaft position sensor is an electronic sensor in vehicles that monitors the position and rotational speed of the crankshaft. It provides critical information to the engine control module (ECM) to determine engine timing, fuel injection timing, and ignition timing, ensuring proper engine operation and performance.");
}

else if (message.includes('what is a camshaft position sensor')) {
  speak("A camshaft position sensor is an electronic sensor in vehicles that monitors the position and rotational speed of the camshaft. It provides critical information to the engine control module (ECM) to determine valve timing, fuel injection timing, and ignition timing, ensuring proper engine operation and performance.");
}
else if (message.includes('what is mechanical engineering')) {
  speak("Mechanical engineering is a branch of engineering that applies principles of physics, mathematics, and materials science to design, analyze, manufacture, and maintain mechanical systems. Mechanical engineers work on a wide range of projects, including machinery, engines, vehicles, robotics, heating and cooling systems, and manufacturing processes.");
}

else if (message.includes('what is stress and strain')) {
  speak("Stress is a measure of the internal forces acting within a material, while strain is a measure of the material's deformation in response to stress. Stress is typically measured in force per unit area (such as pounds per square inch or pascals), while strain is dimensionless and represents the ratio of deformation to original size.");
}

else if (message.includes('what is thermal engineering')) {
  speak("Thermal engineering is a branch of engineering that focuses on the study of heat transfer and its effects on mechanical systems. It involves the design, analysis, and optimization of systems and processes that involve heat generation, transfer, and utilization, such as engines, HVAC systems, power plants, and refrigeration systems.");
}

else if (message.includes('what is fluid mechanics')) {
  speak("Fluid mechanics is a branch of physics and engineering that studies the behavior of fluids (liquids and gases) at rest and in motion. It deals with properties such as fluid flow, pressure, viscosity, and turbulence, and it has applications in various fields, including aerospace, civil engineering, chemical engineering, and environmental science.");
}

else if (message.includes('what is thermodynamics')) {
  speak("Thermodynamics is a branch of physics and engineering that deals with the relationships between heat, work, and energy. It explores concepts such as temperature, entropy, and energy transfer in systems undergoing changes in temperature, pressure, and volume. Thermodynamics has broad applications in fields such as power generation, refrigeration, and chemical processing.");
}

else if (message.includes('what is materials science')) {
  speak("Materials science is a multidisciplinary field that explores the properties, structure, processing, and performance of materials. It encompasses the study of metals, ceramics, polymers, composites, and nanomaterials, with applications in industries such as aerospace, automotive, electronics, biomedical, and construction.");
}

else if (message.includes('what is machine design')) {
  speak("Machine design is a branch of mechanical engineering that focuses on the design, analysis, and optimization of mechanical systems and components. It involves the application of engineering principles and techniques to create machines, mechanisms, and devices that perform specific functions, such as power transmission, motion control, and load handling.");
}

else if (message.includes('what is kinematics')) {
  speak("Kinematics is a branch of mechanics that studies the motion of objects without considering the forces causing the motion. It deals with concepts such as displacement, velocity, acceleration, and trajectory, and it is used to analyze and design mechanisms and machines in various applications, including robotics, automotive, and aerospace engineering.");
}

else if (message.includes('what is dynamics')) {
  speak("Dynamics is a branch of mechanics that studies the motion of objects and the forces causing the motion. It involves analyzing how objects behave under the influence of forces, including gravitational, frictional, and inertial forces. Dynamics is used to understand and predict the behavior of mechanical systems in various applications, such as vehicle dynamics, structural analysis, and vibration analysis.");
}

else if (message.includes('what is robotics')) {
  speak("Robotics is a multidisciplinary field that involves the design, construction, operation, and use of robots. It combines principles of mechanical engineering, electrical engineering, computer science, and artificial intelligence to create machines that can perform tasks autonomously or with human assistance. Robotics has applications in industries such as manufacturing, healthcare, transportation, and entertainment.");
}

else if (message.includes('what is combustion engineering')) {
  speak("Combustion engineering is a branch of mechanical engineering that focuses on the study of combustion processes and the design of combustion systems. It involves the analysis and optimization of fuel-air mixtures, ignition systems, combustion chambers, and exhaust systems in engines and other combustion devices. Combustion engineering plays a crucial role in power generation, transportation, and heating applications.");
}

else if (message.includes('what is CAD/CAM')) {
  speak("CAD/CAM stands for Computer-Aided Design/Computer-Aided Manufacturing. It refers to the use of computer software and hardware to assist in the design, analysis, and manufacturing of mechanical components and systems. CAD software allows engineers to create detailed 3D models of parts and assemblies, while CAM software enables the programming of computer-controlled machine tools to manufacture those parts.");
}
else if (message.includes('what is a gearbox')) {
  speak("A gearbox, also known as a transmission, is a mechanical device that transmits power from an engine to the wheels of a vehicle. It contains a series of gears with different sizes and ratios that allow the driver to select different speeds and torque outputs, enabling the vehicle to accelerate, decelerate, and operate efficiently under various driving conditions.");
}

else if (message.includes('what is a hydraulic system')) {
  speak("A hydraulic system is a mechanical system that uses pressurized fluid (usually oil) to transmit power and control motion. It consists of components such as hydraulic pumps, cylinders, valves, and actuators, all interconnected by hydraulic lines or hoses. Hydraulic systems are used in various applications, including heavy machinery, construction equipment, and automotive brake systems.");
}

else if (message.includes('what is a pneumatic system')) {
  speak("A pneumatic system is a mechanical system that uses compressed air to transmit power and control motion. It consists of components such as pneumatic cylinders, valves, air compressors, and air reservoirs, all interconnected by pneumatic lines or hoses. Pneumatic systems are used in various applications, including industrial automation, robotics, and pneumatic tools.");
}

else if (message.includes('what is a centrifugal pump')) {
  speak("A centrifugal pump is a mechanical device that uses a rotating impeller to transfer fluid from one location to another by converting rotational energy into kinetic energy. It is commonly used in industries such as water supply, wastewater treatment, chemical processing, and HVAC systems to move liquids with low to medium viscosity.");
}

else if (message.includes('what is a reciprocating compressor')) {
  speak("A reciprocating compressor is a mechanical device that compresses gas by reciprocating piston(s) within a cylinder to increase pressure and decrease volume. It is commonly used in applications such as air compression, refrigeration, and natural gas processing, where high-pressure and low-volume gas is required for various industrial processes.");
}

else if (message.includes('what is a turbine')) {
  speak("A turbine is a rotary mechanical device that extracts energy from a fluid flow (such as water, steam, or gas) and converts it into rotational motion to drive a generator, pump, or propeller. Turbines are commonly used in power generation, propulsion systems, and fluid handling applications, where high-speed rotation is required to produce mechanical or electrical energy.");
}

else if (message.includes('what is a flywheel')) {
  speak("A flywheel is a mechanical device that stores rotational energy by spinning about an axis. It consists of a heavy rotating disc or wheel mounted on a shaft and is used to smooth out fluctuations in rotational speed, store energy, and provide inertia in mechanical systems such as engines, vehicles, and industrial machinery.");
}

else if (message.includes('what is a bearing')) {
  speak("A bearing is a mechanical component that supports and reduces friction between moving parts within a machine or mechanism. It allows smooth rotation or linear motion while minimizing wear and preventing metal-to-metal contact. Bearings come in various types, including ball bearings, roller bearings, and plain bearings, each suited for specific applications and load conditions.");
}

else if (message.includes('what is a heat exchanger')) {
  speak("A heat exchanger is a device used to transfer heat between two or more fluids (or between a fluid and a solid surface) without mixing them together. It consists of tubes, plates, or coils that facilitate the exchange of thermal energy by conduction or convection. Heat exchangers are used in HVAC systems, refrigeration systems, power plants, and industrial processes to control temperatures and optimize energy efficiency.");
}

else if (message.includes('what is a governor')) {
  speak("A governor is a mechanical or electronic device used to regulate the speed or power output of a machine or engine. It operates by controlling the flow of fuel, air, or fluid into the system based on changes in load or operating conditions. Governors are commonly used in engines, turbines, pumps, and other machines to maintain stable operation and prevent overspeeding or underspeeding.");
}

else if (message.includes('what is mechatronics')) {
  speak("Mechatronics is a multidisciplinary field that integrates principles of mechanical engineering, electrical engineering, and computer science to design and create intelligent systems and products. It involves the integration of mechanical components, sensors, actuators, and control systems to create advanced machines and devices with enhanced functionality, automation, and intelligence.");
}

else if (message.includes('what is finite element analysis (FEA)')) {
  speak("Finite element analysis (FEA) is a computerized simulation technique used to predict and analyze the behavior of mechanical structures and components under various loading conditions. It divides complex geometries into smaller elements and applies mathematical models to calculate stress, strain, deformation, and other properties, helping engineers optimize designs and identify potential failure points.");
}

else if (message.includes('what is computational fluid dynamics (CFD)')) {
  speak("Computational fluid dynamics (CFD) is a computerized simulation technique used to analyze the behavior of fluid flow and heat transfer in complex systems and environments. It solves mathematical equations governing fluid motion and properties using numerical methods, providing insights into flow patterns, turbulence, pressure distribution, and thermal performance.");
}

else if (message.includes('what is reverse engineering')) {
  speak("Reverse engineering is the process of disassembling, analyzing, and understanding the design and functionality of a product or system to recreate or improve upon it. It involves using various techniques, such as 3D scanning, computer-aided design (CAD), and prototyping, to extract information and generate new design specifications, often for purposes such as product improvement, troubleshooting, or intellectual property protection.");
}

else if (message.includes('what is a throttle position sensor')) {
  speak("A throttle position sensor is an electronic sensor in vehicles that monitors the position of the throttle valve or throttle plate in the throttle body. It provides feedback to the engine control module (ECM) to adjust fuel injection, ignition timing, and throttle response based on driver input, ensuring smooth engine operation and optimal performance.");
}

else if (message.includes('what is a mass airflow sensor (MAF sensor)')) {
  speak("A mass airflow sensor (MAF sensor) is an electronic sensor in vehicles that measures the mass flow rate of air entering the engine. It provides critical data to the engine control module (ECM) to calculate the proper air-fuel mixture for combustion, ensuring efficient engine operation and performance under various driving conditions.");
}

else if (message.includes('what is a knock sensor')) {
  speak("A knock sensor is an electronic sensor in vehicles that detects abnormal engine vibrations, known as engine knock or detonation, caused by premature combustion of the air-fuel mixture. It provides feedback to the engine control module (ECM) to adjust ignition timing and prevent engine damage, ensuring smooth engine operation and optimal performance.");
}

else if (message.includes('what is a tire pressure monitoring system (TPMS)')) {
  speak("A tire pressure monitoring system (TPMS) is a safety feature in vehicles that monitors the air pressure in the tires and alerts the driver if tire pressure drops below a specified threshold. It helps improve vehicle safety, fuel efficiency, and tire longevity by ensuring proper tire inflation and reducing the risk of tire blowouts or flats while driving.");
}

else if (message.includes('what is a radiator')) {
  speak("A radiator is a heat exchanger used to transfer thermal energy from one medium to another for cooling purposes. In vehicles, radiators dissipate heat from the engine coolant by transferring it to the surrounding air. They typically consist of a series of tubes through which coolant flows, surrounded by fins that increase the surface area for heat exchange.");
}

else if (message.includes('what is an alternator')) {
  speak("An alternator is an electrical generator that converts mechanical energy into electrical energy in the form of alternating current (AC). It is commonly used in vehicles to charge the battery and power the electrical system when the engine is running. Alternators operate by generating electricity through the rotation of a magnetic field within wire coils.");
}

else if (message.includes('what is a battery')) {
  speak("A battery is an electrochemical device that stores chemical energy and converts it into electrical energy when needed. In vehicles, batteries supply electrical power to start the engine, provide power to electrical components when the engine is off, and stabilize voltage fluctuations in the electrical system. Automotive batteries are typically lead-acid or lithium-ion.");
}

else if (message.includes('what is an anti-lock braking system (ABS)')) {
  speak("An anti-lock braking system (ABS) is a safety feature in vehicles that prevents wheels from locking up during braking, thereby maintaining traction with the road and allowing the driver to steer the vehicle while braking. ABS works by modulating brake pressure to individual wheels based on sensor inputs, reducing the risk of skidding and improving vehicle control in emergency braking situations.");
}

else if (message.includes('what is a powertrain')) {
  speak("A powertrain is the system in a vehicle that generates power and delivers it to the wheels to propel the vehicle. It typically consists of an engine, transmission, driveshaft, differential, and wheels, and it may include additional components such as a clutch, torque converter, or transfer case, depending on the vehicle's configuration and drivetrain layout.");
}

else if (message.includes('what is a traction control system (TCS)')) {
  speak("A traction control system (TCS) is a vehicle safety feature that prevents wheels from spinning excessively during acceleration by reducing engine power or applying individual wheel brakes to maintain traction with the road surface. TCS helps improve vehicle stability and control on slippery or uneven road surfaces, reducing the risk of skidding or loss of control.");
}

else if (message.includes('what is a power steering')) {
  speak("Power steering is a system in vehicles that assists the driver in steering the vehicle by using hydraulic or electric power to augment steering effort. It reduces the force required to turn the steering wheel, especially at low speeds or when parking, making it easier for the driver to control the vehicle.");
}

else if (message.includes('what is a stepper motor')) {
  speak("A stepper motor is a type of electric motor that divides a full rotation into a number of equal steps, allowing precise control of angular position and speed. Stepper motors are widely used in applications such as CNC machines, 3D printers, robotic systems, and disk drives, where accurate positioning and control are required.");
}

else if (message.includes('what is an encoder')) {
  speak("An encoder is a sensor or transducer that converts mechanical motion into electrical signals used to determine position, velocity, and direction. Encoders are commonly used in motion control systems, robotics, industrial automation, and automotive applications to provide feedback for accurate position and speed control.");
}

else if (message.includes('what is a field-programmable gate array (FPGA)')) {
  speak("A field-programmable gate array (FPGA) is an integrated circuit that can be configured by a designer after manufacturing, allowing it to perform a wide range of digital functions. FPGAs consist of an array of programmable logic blocks interconnected by programmable routing channels, making them highly flexible and suitable for prototyping, emulation, and high-performance computing applications.");
}

else if (message.includes('what is a microelectromechanical system (MEMS)')) {
  speak("A microelectromechanical system (MEMS) is a technology that integrates mechanical and electrical components on a microscopic scale using semiconductor manufacturing techniques. MEMS devices include sensors, actuators, and microstructures, and find applications in automotive, consumer electronics, medical devices, and industrial systems.");
}

else if (message.includes('what is an antenna')) {
  speak("An antenna is a transducer that converts electrical signals into electromagnetic waves (transmission) or vice versa (reception). Antennas are used in wireless communication systems to transmit and receive radio frequency (RF) signals, such as those used in radio broadcasting, television broadcasting, cellular communication, and Wi-Fi.");
}

else if (message.includes('what is a power electronics converter')) {
  speak("A power electronics converter is an electronic circuit that converts electrical power from one form to another. Converters can change voltage levels, current levels, frequency, or phase of electrical power, and are widely used in power supply systems, motor drives, renewable energy systems, and electric vehicle charging.");
}

else if (message.includes('what is a field-effect transistor (FET)')) {
  speak("A field-effect transistor (FET) is a semiconductor device that uses an electric field to control the conductivity of a channel through which current flows. FETs are used in amplifiers, switches, oscillators, and other electronic circuits, and come in various types, including MOSFETs (Metal-Oxide-Semiconductor FETs) and JFETs (Junction Field-Effect Transistors).");
}

else if (message.includes('what is an integrated circuit (IC)')) {
  speak("An integrated circuit (IC), also known as a chip or microchip, is a miniaturized electronic circuit consisting of semiconductor devices and passive components fabricated on a single semiconductor wafer or chip. ICs are the backbone of modern electronics, enabling the creation of complex electronic systems in small packages.");
}

else if (message.includes('what is a binary number system')) {
  speak("The binary number system is a base-2 numeral system that uses two symbols, typically 0 and 1, to represent numbers. In digital systems, binary numbers are used to represent data and perform arithmetic and logical operations. Each digit in a binary number is called a bit, and groups of 8 bits are called bytes.");
}

else if (message.includes('what is an op-amp')) {
  speak("An operational amplifier (op-amp) is a high-gain electronic voltage amplifier with differential inputs and a single output. Op-amps are widely used in analog electronic circuits for amplification, filtering, signal conditioning, mathematical operations, and many other applications.");
}

else if (message.includes('what is a logic level')) {
  speak("A logic level refers to the voltage level that represents a binary state in digital electronic circuits. Typically, a high logic level (often denoted as '1') represents a voltage near the supply voltage (e.g., 3.3 volts or 5 volts), while a low logic level (often denoted as '0') represents a voltage near ground (0 volts).");
}

else if (message.includes('what is a flip-flop')) {
  speak("A flip-flop is a digital logic circuit that stores binary data in the form of a state. It has two stable states, typically represented as 0 and 1, and is used for data storage, transfer, and sequential logic operations in digital systems like computers, counters, and registers.");
}

else if (message.includes('what is an electric motor')) {
  speak("An electric motor is a device that converts electrical energy into mechanical energy through electromagnetic interactions. It consists of a rotor, which rotates, and a stator, which generates a rotating magnetic field. Electric motors are used in various applications, including industrial machinery, appliances, and transportation.");
}

else if (message.includes('what is a voltage regulator')) {
  speak("A voltage regulator is an electronic circuit or device that maintains a constant output voltage despite variations in input voltage, load currents, or temperature. Voltage regulators are used to stabilize and regulate voltage levels in electronic circuits, ensuring reliable operation of connected devices.");
}

else if (message.includes('what is an inductor')) {
  speak("An inductor is a passive electrical component consisting of a coil of wire wound around a core, typically made of ferromagnetic material. Inductors store energy in the form of a magnetic field and resist changes in current flow. They are commonly used in filters, oscillators, transformers, and signal processing circuits.");
}

else if (message.includes('what is a frequency in electronics')) {
  speak("Frequency in electronics refers to the number of cycles per unit of time of a periodic waveform, usually measured in hertz (Hz). In alternating current (AC) circuits, frequency represents the rate at which the current alternates direction, while in digital systems, it refers to the clock speed or data rate.");
}

else if (message.includes('what is an op-amp')) {
  speak("An operational amplifier (op-amp) is a high-gain electronic voltage amplifier with differential inputs and a single output. Op-amps are widely used in analog electronic circuits for amplification, filtering, signal conditioning, mathematical operations, and many other applications.");
}

else if (message.includes('what is a logic level')) {
  speak("A logic level refers to the voltage level that represents a binary state in digital electronic circuits. Typically, a high logic level (often denoted as '1') represents a voltage near the supply voltage (e.g., 3.3 volts or 5 volts), while a low logic level (often denoted as '0') represents a voltage near ground (0 volts).");
}

else if (message.includes('what is a sediment control measure')) {
  speak("A sediment control measure is a practice or structure used to prevent soil erosion and sedimentation, particularly during construction activities. Measures include silt fences, erosion control blankets, sediment traps, and vegetative buffers, designed to retain sediment on-site and protect water quality.");
}

else if (message.includes('what is a dam spillway')) {
  speak("A dam spillway is a structure built into or adjacent to a dam to safely release excess water from the reservoir during floods or high-flow events. Spillways can be controlled or uncontrolled and may include features such as gates, channels, or labyrinth weirs to regulate flow.");
}

else if (message.includes('what is a floodplain')) {
  speak("A floodplain is a low-lying area adjacent to a river, stream, or other water body that is prone to flooding during periods of high water flow. Floodplains play a natural role in regulating water levels and supporting aquatic habitats but can pose risks to human development without proper flood management measures.");
}

else if (message.includes('what is a hydrological model')) {
  speak("A hydrological model is a mathematical representation of the hydrological processes occurring in a watershed or river basin. Hydrological models simulate rainfall, runoff, evaporation, infiltration, and other water-related processes to assess water availability, flood risk, and environmental impacts.");
}

else if (message.includes('what is a cut and fill in construction')) {
  speak("Cut and fill is a process in earthmoving where soil is excavated (cut) from one area and used to fill (raise) another area to create a level surface. This technique is commonly used in road construction, site leveling, and creating foundations.");
}

else if (message.includes('what is a load-bearing structure')) {
  speak("A load-bearing structure is a construction that supports and transfers loads from the building to the foundation. The walls, columns, and beams of a load-bearing structure are designed to handle both the weight of the building and any additional loads, such as occupants and furniture.");
}

else if (message.includes('what is a non-load-bearing wall')) {
  speak("A non-load-bearing wall is a wall that does not support any structural weight other than its own. These walls are primarily used for dividing spaces within a building and do not contribute to the building's structural integrity.");
}

else if (message.includes('what is a construction manager at risk')) {
  speak("A construction manager at risk (CMAR) is a project delivery method where the construction manager commits to completing the project within a guaranteed maximum price (GMP). The CMAR provides pre-construction services and assumes the risk for construction performance, ensuring cost control and project quality.");
}

else if (message.includes('what is geotechnical investigation')) {
  speak("A geotechnical investigation is the process of assessing the soil and rock properties at a construction site. It involves drilling, sampling, and testing to gather information on the subsurface conditions, which is crucial for designing foundations and other structures.");
}

else if (message.includes('what is a construction specification')) {
  speak("A construction specification is a detailed, written document that describes the materials, standards, and workmanship required for a construction project. Specifications provide clear instructions to contractors and ensure that the project meets the desired quality and performance criteria.");
}

else if (message.includes('what is a construction permit')) {
  speak("A construction permit is an official approval issued by a local government authority that allows the construction, alteration, or renovation of a building. Permits ensure that the work complies with building codes, zoning regulations, and safety standards.");
}

else if (message.includes('what is an environmental impact assessment')) {
  speak("An environmental impact assessment (EIA) is a process that evaluates the potential environmental effects of a proposed project. It aims to identify and mitigate adverse impacts on the environment and ensure sustainable development. The EIA process includes public consultation, data analysis, and the development of mitigation strategies.");
}


else if (message.includes('what is a retaining structure')) {
  speak("A retaining structure is a built structure designed to hold back or support soil, rock, or water. Examples include retaining walls, bulkheads, and embankments, used to prevent erosion, manage slopes, and create usable land areas.");
}

else if (message.includes('what is site grading')) {
  speak("Site grading involves reshaping the land surface to prepare for construction. It includes cutting, filling, and leveling the ground to create a stable base, ensure proper drainage, and meet design specifications for the project.");
}

else if (message.includes('what is a building envelope')) {
  speak("The building envelope is the physical barrier between the interior and exterior of a building, including walls, floors, roofs, windows, and doors. It plays a crucial role in energy efficiency, climate control, and occupant comfort.");
}

else if (message.includes('what is a construction schedule')) {
  speak("A construction schedule is a detailed plan that outlines the timeline and sequence of activities required to complete a construction project. It helps manage time, resources, and deadlines, ensuring the project progresses efficiently.");
}

else if (message.includes('what is a construction contract')) {
  speak("A construction contract is a legally binding agreement between the owner and the contractor that specifies the scope of work, timeline, cost, and terms and conditions of the construction project. It ensures that both parties understand their responsibilities and expectations.");
}


else if (message.includes('what is a differential pair')) {
  speak("A differential pair is a configuration of two transistors or other active devices that amplify the difference between two input signals. It is widely used in analog circuits, such as operational amplifiers, to improve noise immunity and signal integrity.");
}

else if (message.includes('what is synchronous motor')) {
  speak("A synchronous motor is an AC motor that operates at a speed synchronized with the frequency of the supply current. It is used in applications requiring precise speed control, such as clocks, conveyor systems, and robotics.");
}

else if (message.includes('what is asynchronous motor')) {
  speak("An asynchronous motor, also known as an induction motor, is an AC motor in which the rotor does not rotate in synchronism with the stator magnetic field. It is widely used in industrial applications due to its robustness, simplicity, and cost-effectiveness.");
}

else if (message.includes('what is fault tolerance')) {
  speak("Fault tolerance is the ability of a system to continue operating properly in the event of the failure of some of its components. It is achieved through redundancy, error detection and correction, and other techniques to ensure reliability and continuous operation.");
}

else if (message.includes('what is an encoder')) {
  speak("An encoder is a device that converts motion or position information into an electrical signal. Encoders are used in various applications, such as robotics, industrial automation, and motor control, to provide feedback on position, speed, and direction.");
}


else if (message.includes('what is a sampling rate')) {
  speak("The sampling rate, or sampling frequency, is the number of samples taken per second from a continuous signal to make it a discrete signal. It is an important parameter in digital signal processing and affects the quality and accuracy of the digital representation.");
}

else if (message.includes('what is a Nyquist rate')) {
  speak("The Nyquist rate is the minimum sampling rate required to avoid aliasing and accurately capture a continuous signal. It is equal to twice the highest frequency present in the signal. Sampling at or above this rate ensures that the signal can be fully reconstructed from its samples.");
}

else if (message.includes('what is a signal-to-noise ratio')) {
  speak("The signal-to-noise ratio (SNR) is a measure of the strength of a signal relative to the background noise. It is typically expressed in decibels (dB) and indicates the clarity and quality of the signal, with a higher SNR representing a cleaner signal.");
}

else if (message.includes('what is Fourier transform')) {
  speak("The Fourier transform is a mathematical technique that transforms a time-domain signal into its frequency-domain representation. It is used in signal processing to analyze the frequency content of signals and is fundamental in many applications, including audio processing and communications.");
}

else if (message.includes('what is an ideal transformer')) {
  speak("An ideal transformer is a theoretical concept of a transformer with perfect efficiency, meaning no energy loss during the transfer of electrical power between its windings. It assumes 100% coupling, zero resistance, and zero core losses.");
}

else if (message.includes('what is a noise figure')) {
  speak("The noise figure is a measure of the degradation of the signal-to-noise ratio as a signal passes through a system or component. It quantifies how much noise is added by the component and is used to evaluate the performance of amplifiers, receivers, and other electronic systems.");
}

else if (message.includes('what is electromagnetic interference')) {
  speak("Electromagnetic interference (EMI) is the disturbance generated by external sources that affect an electrical circuit. EMI can degrade the performance of the circuit or even cause it to malfunction. It is an important consideration in the design of electronic systems and devices.");
}

else if (message.includes('what is a ground loop')) {
  speak("A ground loop is an unwanted current that flows in a circuit due to different ground potentials at different points in the system. It can cause interference and noise in audio, video, and data signals, and is often addressed by proper grounding and isolation techniques.");
}

else if (message.includes('what is a transmission line')) {
  speak("A transmission line is a specialized cable or other structure designed to carry alternating current (AC) of radio frequency. Transmission lines are used to transmit electrical energy and signals with minimal losses and are essential in high-frequency communications and power distribution systems.");
}

else if (message.includes('what is standing wave ratio')) {
  speak("The standing wave ratio (SWR) is a measure of the efficiency of power transmission from a transmission line to a load. It is the ratio of the amplitude of the standing wave's maximum to its minimum. An SWR of 1:1 indicates perfect impedance matching, while higher values indicate reflections and mismatches.");
}

else if (message.includes('what is a balun')) {
  speak("A balun is a type of transformer that converts between balanced and unbalanced signals. It is used in RF applications to connect devices with different impedance characteristics and to minimize signal reflections and losses.");
}

else if (message.includes('what is a Smith chart')) {
  speak("A Smith chart is a graphical tool used for solving problems with transmission lines and matching circuits in RF engineering. It represents complex impedance and reflection coefficients, making it easier to visualize and design impedance matching networks.");
}

else if (message.includes('what is a patch antenna')) {
  speak("A patch antenna is a type of antenna with a low profile, which can be mounted on a flat surface. It consists of a flat rectangular sheet or 'patch' of metal mounted over a larger sheet of metal called a ground plane. Patch antennas are used in various applications including mobile devices, GPS, and communication systems.");
}

else if (message.includes('what is a waveguide')) {
  speak("A waveguide is a structure that guides electromagnetic waves from one point to another. It is used in microwave communications, radar, and optical fiber systems to efficiently transfer energy with minimal losses. Waveguides can be in the form of hollow metallic tubes, dielectric slabs, or optical fibers.");
}

else if (message.includes('what is a varactor diode')) {
  speak("A varactor diode is a type of diode whose capacitance varies with the applied voltage. It is used in RF circuits, such as tuners and frequency modulators, to electronically tune the frequency of oscillators and filters.");
}

else if (message.includes('what is a Gunn diode')) {
  speak("A Gunn diode is a type of diode used to generate microwave frequencies. It operates based on the Gunn effect, where negative differential resistance allows it to generate oscillations. Gunn diodes are used in applications like radar and microwave communications.");
}

else if (message.includes('what is a PIN diode')) {
  speak("A PIN diode is a type of diode with a wide, undoped intrinsic semiconductor region between the p-type and n-type regions. It is used in RF switches, attenuators, and photodetectors, offering low capacitance and fast switching speeds.");
}

else if (message.includes('what is a Zener diode')) {
  speak("A Zener diode is a type of diode designed to allow current to flow in the reverse direction when a specific reverse voltage is reached. It is used for voltage regulation and protection in electronic circuits by maintaining a stable reference voltage.");
}

else if (message.includes('what is a photodiode')) {
  speak("A photodiode is a semiconductor device that converts light into an electrical current. It operates by generating a current when exposed to light and is used in applications like optical communication systems, light meters, and photodetectors.");
}

else if (message.includes('what is a laser diode')) {
  speak("A laser diode is a semiconductor device that emits coherent light when current flows through it. It is widely used in applications such as fiber optic communications, barcode readers, laser pointers, and optical storage devices.");
}

else if (message.includes('what is a rectenna')) {
  speak("A rectenna, a combination of rectifier and antenna, is a special type of antenna that converts electromagnetic energy into direct current (DC) electricity. It is used in wireless power transmission and energy harvesting applications.");
}


else if (message.includes('what is an antenna')) {
  speak("An antenna is a device used to transmit or receive electromagnetic waves. Antennas convert electrical signals into electromagnetic waves for transmission and convert received electromagnetic waves back into electrical signals for reception. They are used in communication systems, radar, and broadcasting.");
}

else if (message.includes('what is a waveform generator')) {
  speak("A waveform generator is an electronic device that produces electrical waveforms of different shapes, such as sine waves, square waves, and triangular waves. It is used in various testing and development applications to simulate signals and test circuits.");
}

else if (message.includes('what is a Schmitt trigger')) {
  speak("A Schmitt trigger is an electronic circuit that converts an analog input signal into a digital output signal with hysteresis, providing noise immunity and cleaner switching. It is used to eliminate noise from signals and to create stable digital signals from slow or noisy inputs.");
}

else if (message.includes('what is an impedance matching')) {
  speak("Impedance matching is the process of making the impedance of a source equal to the impedance of a load to maximize power transfer and minimize reflections. It is important in RF and audio applications to ensure efficient signal transmission.");
}

else if (message.includes('what is a synchronous rectifier')) {
  speak("A synchronous rectifier is a type of rectifier that uses active devices, such as transistors, instead of diodes to convert AC to DC. This method improves efficiency by reducing voltage drop and power loss associated with diode rectifiers.");
}

else if (message.includes('what is a transducer')) {
  speak("A transducer is a device that converts one form of energy into another. In the context of electronics, it typically converts physical quantities such as temperature, pressure, or light into electrical signals, and vice versa.");
}

else if (message.includes('what is a linear regulator')) {
  speak("A linear regulator is a type of voltage regulator that uses a variable resistor (transistor) to maintain a constant output voltage. It provides low noise and a stable output but is less efficient than switching regulators due to continuous power dissipation.");
}

else if (message.includes('what is a switching regulator')) {
  speak("A switching regulator is a type of voltage regulator that uses switching elements (transistors) and energy storage components (inductors, capacitors) to efficiently convert and regulate voltage. It is more efficient than a linear regulator, especially at large voltage differences.");
}


else if (message.includes('what is a microprocessor architecture')) {
  speak("Microprocessor architecture refers to the design and organization of the components of a microprocessor, including its instruction set, data paths, control unit, and memory organization. Different architectures are optimized for various types of tasks and performance requirements.");
}

else if (message.includes('what is signal integrity')) {
  speak("Signal integrity refers to the quality and reliability of an electrical signal as it travels through a circuit. It involves maintaining the integrity of the signal to prevent data loss, distortion, and timing issues in high-speed digital circuits.");
}

else if (message.includes('what is FPGA')) {
  speak("An FPGA, or Field-Programmable Gate Array, is a type of integrated circuit that can be programmed by the user after manufacturing. FPGAs are used in a variety of applications for custom hardware implementations and can be reconfigured as needed.");
}

else if (message.includes('what is a communication protocol')) {
  speak("A communication protocol is a set of rules and conventions that allows devices to communicate with each other. Protocols define the formats and procedures for data exchange and are essential for ensuring reliable and accurate communication in networks.");
}

else if (message.includes('what is an ADC')) {
  speak("An ADC, or Analog-to-Digital Converter, is a device that converts an analog signal into a digital signal. ADCs are used in various applications to enable digital systems to process real-world analog inputs, such as sound or temperature.");
}

else if (message.includes('what is virtual collaboration')) {
  speak("Virtual collaboration refers to the process of working together on projects, tasks, or activities in a digital environment, typically using online communication and collaboration tools. It enables geographically dispersed teams to collaborate in real-time, share documents, hold meetings, and coordinate activities, regardless of physical location.");
}
else if (message.includes('what is e-commerce')) {
  speak("E-commerce, short for electronic commerce, refers to the buying and selling of goods or services over the internet or other electronic networks. It encompasses online retail stores, digital marketplaces, and electronic payment systems, enabling businesses and consumers to conduct transactions digitally without physical interaction.");
}
else if (message.includes('what is digital marketing')) {
  speak("Digital marketing is the practice of promoting products, services, or brands using digital channels, such as websites, search engines, social media, email, and mobile apps. It involves various techniques, such as search engine optimization (SEO), social media marketing, content marketing, email marketing, and pay-per-click advertising, to reach and engage target audiences online.");
}
else if (message.includes('what is artificial general intelligence')) {
  speak("Artificial General Intelligence (AGI), also known as strong AI or human-level AI, refers to AI systems that possess the ability to understand, learn, and apply knowledge in a manner similar to human intelligence. AGI would be capable of performing any intellectual task that a human can do, across a wide range of domains, and exhibit general-purpose problem-solving abilities.");
}
else if (message.includes('what is machine learning')) {
  speak("Machine learning is a subset of artificial intelligence that enables computer systems to learn from data, identify patterns, and make decisions with minimal human intervention. It involves algorithms and statistical models that allow computers to improve their performance on a task through experience, without being explicitly programmed.");
}
else if (message.includes('what is natural language processing')) {
  speak("Natural Language Processing (NLP) is a subfield of artificial intelligence that focuses on the interaction between computers and humans through natural language. It enables computers to understand, interpret, and generate human language, allowing for tasks such as language translation, sentiment analysis, and chatbot interactions.");
}
else if (message.includes('what is neural network')) {
  speak("A neural network is a computational model inspired by the structure and function of the human brain. It consists of interconnected nodes, called neurons, organized into layers. Neural networks can learn complex patterns from data and make predictions or decisions based on input information.");
}
else if (message.includes('what is reinforcement learning')) {
  speak("Reinforcement learning is a type of machine learning that focuses on training agents to make sequential decisions in an environment to maximize rewards. It involves learning through trial and error, where the agent receives feedback in the form of rewards or penalties based on its actions.");
}
else if (message.includes('what is computer vision')) {
  speak("Computer vision is a field of artificial intelligence that enables computers to interpret and understand the visual world. It involves tasks such as image recognition, object detection, and scene understanding, allowing computers to analyze and extract information from digital images or videos.");
}
else if (message.includes('what is image processing')) {
  speak("Image processing is a technique of performing operations on an image to enhance or extract useful information. It involves techniques such as filtering, edge detection, segmentation, and image compression, allowing for tasks such as image enhancement, feature extraction, and pattern recognition.");
}
else if (message.includes('what is data mining')) {
  speak("Data mining is the process of discovering patterns, trends, and insights from large datasets. It involves various techniques such as clustering, classification, regression, and association rule mining, allowing organizations to extract valuable knowledge from data and make informed decisions.");
}
else if (message.includes('what is computer graphics')) {
  speak("Computer graphics is a field of computer science that deals with generating and manipulating visual content using computers. It encompasses tasks such as rendering, modeling, animation, and visualization, enabling the creation of images, videos, and interactive simulations.");
}
else if (message.includes('what is 3D printing')) {
  speak("3D printing, also known as additive manufacturing, is a process of creating three-dimensional objects layer by layer from digital models. It involves the deposition of material, such as plastic, metal, or ceramics, to build objects with complex geometries. 3D printing has applications in prototyping, manufacturing, healthcare, and education.");
}
else if (message.includes('what is internet')) {
  speak("The internet is a global network of interconnected computers and devices that use the Internet Protocol Suite (TCP/IP) to communicate with each other. It enables the exchange of data, information, and resources across geographical boundaries, connecting billions of users worldwide.");
}
else if (message.includes('what is world wide web')) {
  speak("The World Wide Web (WWW) is an information system on the internet that allows users to access and share documents and resources linked through hyperlinks. It is based on the Hypertext Transfer Protocol (HTTP) and consists of web pages, websites, and web applications accessible via web browsers.");
}
else if (message.includes('what is cloud storage')) {
  speak("Cloud storage is a service model in which data is maintained, managed, and backed up remotely and made available to users over a network (typically the internet). It offers scalability, accessibility, and cost-effectiveness compared to traditional on-premises storage solutions.");
}
else if (message.includes('what is edge computing')) {
  speak("Edge computing is a distributed computing paradigm that brings computation and data storage closer to the location where it is needed, improving response times and saving bandwidth. It enables data processing and analysis to occur near the data source or edge device, rather than relying solely on centralized data centers.");
}
else if (message.includes('what is computer network')) {
  speak("A computer network is a set of interconnected devices, such as computers, servers, routers, and switches, that communicate with each other to share resources and information. Networks can be classified based on their geographic scope (LAN, WAN, MAN) and their connection method (wired or wireless).");
}
else if (message.includes('what is operating system')) {
  speak("An operating system (OS) is a software that manages computer hardware and provides common services for computer programs. It acts as an intermediary between users and computer hardware, allowing users to interact with the hardware and run applications. Examples of operating systems include Windows, macOS, Linux, and Unix.");
}
else if (message.includes('what is open source software')) {
  speak("Open source software is software with source code that anyone can inspect, modify, and enhance. It is typically developed in a collaborative and transparent manner, with the source code being freely available to the public. Examples of open source software include the Linux operating system, the Firefox web browser, and the Apache web server.");
}
else if (message.includes('what is closed source software')) {
  speak("Closed source software, also known as proprietary software, is software whose source code is not freely available to the public. It is usually developed by a single company or organization, and users must obtain a license to use, modify, or distribute the software. Examples of closed source software include Microsoft Windows, Adobe Photoshop, and Oracle Database.");
}
else if (message.includes('what is encryption')) {
  speak("Encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
}
else if (message.includes('what is decryption')) {
  speak("Decryption is the process of converting ciphertext back into plaintext, thereby restoring the original data. It requires the use of the appropriate decryption key or algorithm to reverse the encryption process and make the data readable again.");
}
else if (message.includes('what is computer virus')) {
  speak("A computer virus is a type of malicious software that replicates itself and spreads to other computers or devices. It can cause various harmful effects, such as corrupting data, stealing personal information, and disrupting computer operations. Computer viruses often spread through infected email attachments, file downloads, or removable media.");
}
else if (message.includes('what is malware')) {
  speak("Malware, short for malicious software, is a broad category of software that is designed to cause harm to a computer system or its users. It includes viruses, worms, Trojans, ransomware, spyware, and adware, among other types of malicious programs. Malware can steal sensitive information, damage files, and disrupt system operations.");
}
else if (message.includes('what is firewall')) {
  speak("A firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted internal network and untrusted external networks (such as the internet), allowing only authorized traffic to pass through and blocking or filtering potentially malicious traffic.");
}
else if (message.includes('what is data breach')) {
  speak("A data breach is a security incident in which sensitive, protected, or confidential data is accessed, stolen, or exposed by an unauthorized individual or entity. Data breaches can occur due to various factors, such as cyberattacks, insider threats, human error, or system vulnerabilities. They can lead to financial loss, reputational damage, and legal consequences for organizations.");
}
else if (message.includes('what is phishing')) {
  speak("Phishing is a cyberattack technique in which attackers impersonate legitimate individuals or organizations to deceive users into providing sensitive information, such as usernames, passwords, or financial details. Phishing attacks are often carried out via email, instant messaging, or social media, and they exploit human psychology and trust to trick victims into taking action.");
}
else if (message.includes('what is social engineering')) {
  speak("Social engineering is a manipulation technique used by attackers to deceive individuals into divulging confidential information, performing actions, or compromising security measures. It exploits human psychology and emotions, such as trust, fear, or curiosity, to trick victims into providing access to sensitive information or systems.");
}
else if (message.includes('what is cybercrime')) {
  speak("Cybercrime refers to criminal activities that are carried out using computers, networks, or the internet. It includes a wide range of illicit activities, such as hacking, identity theft, fraud, phishing, malware distribution, cyberstalking, and online harassment. Cybercrime poses significant threats to individuals, organizations, and governments worldwide.");
}
else if (message.includes('what is digital footprint')) {
  speak("A digital footprint is the trail of data and information that individuals leave behind when using digital devices and the internet. It includes records of online activities, such as browsing history, social media posts, emails, downloads, and transactions. Digital footprints can have privacy implications and may be used by companies or governments to track or profile individuals.");
}
else if (message.includes('what is cyber security')) {
  speak("Cyber security is the practice of protecting computers, servers, mobile devices, electronic systems, networks, and data from malicious attacks. It involves implementing security measures, processes, and technologies to prevent, detect, and respond to cyber threats, such as malware, ransomware, phishing, and hacking.");
}
else if (message.includes('what is dark web')) {
  speak("The dark web is a part of the internet that is not indexed by traditional search engines and requires special software, configurations, or authorization to access. It is often associated with illegal activities, such as the sale of drugs, weapons, counterfeit goods, stolen data, and hacking tools, as well as forums for cybercriminals and other illicit communities.");
}
else if (message.includes('what is deep web')) {
  speak("The deep web refers to parts of the internet that are not indexed by standard search engines, making them inaccessible to most users. It includes content that is behind paywalls, password-protected sites, or dynamically generated pages that are not easily discoverable. The deep web is estimated to be much larger than the surface web, which is indexed by search engines.");
}
else if (message.includes('what is biometric authentication')) {
  speak("Biometric authentication is a security process that uses unique biological characteristics, such as fingerprints, facial features, iris patterns, or voiceprints, to verify the identity of individuals. It provides a more secure and convenient method of authentication compared to traditional passwords or PINs, as biometric traits are difficult to replicate or steal.");
}
else if (message.includes('what is quantum computing')) {
  speak("Quantum computing is a type of computing that uses quantum-mechanical phenomena, such as superposition and entanglement, to perform operations on data. It has the potential to solve certain problems much faster than classical computers, particularly in areas such as cryptography, optimization, and simulation.");
}
else if (message.includes('what is computer hardware')) {
  speak("Computer hardware refers to the physical components of a computer system that you can touch and feel. This includes components such as the motherboard, CPU (Central Processing Unit), memory (RAM), storage devices (hard drives, SSDs), graphics cards, power supply, and peripherals (keyboard, mouse, monitor, etc.). Hardware is essential for a computer to function.");
}
else if (message.includes('what is computer software')) {
  speak("Computer software refers to programs and instructions that tell a computer what to do. It includes both system software, which manages the hardware and provides a platform for running applications, and application software, which performs specific tasks or functions for users. Examples of software include operating systems, word processors, web browsers, and games.");
}
else if (message.includes('what is computer programming')) {
  speak("Computer programming, also known as coding or software development, is the process of designing, writing, testing, and maintaining computer programs. It involves using programming languages, such as Python, Java, C++, and JavaScript, to create instructions that a computer can understand and execute to perform desired tasks or functions.");
}
else if (message.includes('what is computer architecture')) {
  speak("Computer architecture refers to the structure, design, and organization of computer systems, including their components, interactions, and functionality. It encompasses hardware components, such as processors, memory, buses, and input/output devices, as well as system organization, instruction sets, and performance optimization techniques.");
}
else if (message.includes('what is computer network')) {
  speak("A computer network is a set of interconnected devices, such as computers, servers, routers, and switches, that communicate with each other to share resources and information. Networks can be classified based on their geographic scope (LAN, WAN, MAN) and their connection method (wired or wireless).");
}
else if (message.includes('what is computer security')) {
  speak("Computer security is the practice of protecting computers, servers, mobile devices, electronic systems, networks, and data from malicious attacks. It involves implementing security measures, processes, and technologies to prevent, detect, and respond to cyber threats, such as malware, ransomware, phishing, and hacking.");
}
else if (message.includes('what is computer virus')) {
  speak("A computer virus is a type of malicious software that replicates itself and spreads to other computers or devices. It can cause various harmful effects, such as corrupting data, stealing personal information, and disrupting computer operations. Computer viruses often spread through infected email attachments, file downloads, or removable media.");
}
else if (message.includes('what is computer memory')) {
  speak("Computer memory, also known as RAM (Random Access Memory), is a hardware component that temporarily stores data and instructions that a computer's CPU (Central Processing Unit) needs to access quickly. It allows for fast read and write operations, enabling computers to run applications and process data efficiently.");
}
else if (message.includes('what is computer graphics')) {
  speak("Computer graphics is a field of computer science that deals with generating and manipulating visual content using computers. It encompasses tasks such as rendering, modeling, animation, and visualization, enabling the creation of images, videos, and interactive simulations.");
}
else if (message.includes('what is computer vision')) {
  speak("Computer vision is a field of artificial intelligence that enables computers to interpret and understand the visual world. It involves tasks such as image recognition, object detection, and scene understanding, allowing computers to analyze and extract information from digital images or videos.");
}
else if (message.includes('what is computer algorithm')) {
  speak("A computer algorithm is a step-by-step procedure or formula for solving a problem or accomplishing a task. It is a set of rules or instructions that a computer follows to perform a specific computation or operation, such as sorting a list of numbers, searching for information, or encrypting data.");
}
else if (message.includes('what is computer science')) {
  speak("Computer science is the study of algorithms, computation, information, and computer systems, including their theory, design, development, and application. It encompasses various subfields, such as artificial intelligence, machine learning, data science, software engineering, and computer networking.");
}
else if (message.includes('what is computer engineering')) {
  speak("Computer engineering is a discipline that combines aspects of both computer science and electrical engineering to design, develop, and maintain computer hardware and software systems. It involves the study of computer architecture, digital logic, microprocessors, integrated circuits, and embedded systems, among other topics.");
}
else if (message.includes('what is computer language')) {
  speak("A computer language, also known as a programming language, is a formal language used to write instructions for a computer to execute. It provides a set of rules and syntax for expressing algorithms and data structures, allowing programmers to communicate with computers and develop software applications.");
}
else if (message.includes('what is computer code')) {
  speak("Computer code, also known as source code or programming code, is a set of instructions written in a programming language that tells a computer how to perform specific tasks or functions. It is human-readable text that is translated into machine code by a compiler or interpreter, allowing computers to execute the instructions.");
}
else if (message.includes('what is computer monitor')) {
  speak("A computer monitor is an output device that displays visual information generated by a computer, such as text, graphics, and video. It consists of a screen or display panel, which uses technologies such as LCD (Liquid Crystal Display) or LED (Light Emitting Diode) to produce images for viewing by users.");
}
else if (message.includes('what is computer keyboard')) {
  speak("A computer keyboard is an input device used to enter text, numbers, and commands into a computer system. It consists of a set of keys arranged in a specific layout, including alphanumeric keys, function keys, modifier keys (Shift, Ctrl, Alt), and special-purpose keys (Enter, Backspace, Escape). Keyboards can be connected to computers via USB, Bluetooth, or other interfaces.");
}
else if (message.includes('what is computer mouse')) {
  speak("A computer mouse is an input device used to control the movement of a cursor or pointer on a computer screen. It typically consists of a handheld device with one or more buttons and a small, rounded body that users can move across a flat surface to navigate graphical user interfaces (GUIs) and interact with digital objects.");
}
else if (message.includes('what is computer processor')) {
  speak("A computer processor, also known as a CPU (Central Processing Unit), is the brain of a computer system. It executes instructions stored in computer programs by performing arithmetic, logic, and control operations. Processors come in various architectures and speeds, and they play a crucial role in determining the performance of a computer.");
}
else if (message.includes('what is computer network')) {
  speak("A computer network is a set of interconnected devices, such as computers, servers, routers, and switches, that communicate with each other to share resources and information. Networks can be classified based on their geographic scope (LAN, WAN, MAN) and their connection method (wired or wireless).");
}
else if (message.includes('what is computer server')) {
  speak("A computer server is a specialized computer system designed to provide services")
}
else if (message.includes('what is computer file')) {
  speak("A computer file is a collection of data or information that is stored on a computer system and can be accessed and manipulated by software programs. Files can contain text, images, audio, video, executable code, or other types of data, and they are organized into directories or folders within a file system.");
}
else if (message.includes('what is computer folder')) {
  speak("A computer folder, also known as a directory, is a virtual container used to organize and store files on a computer system. Folders can contain files and other folders, allowing users to create a hierarchical structure for organizing and managing their data. Folders are essential for maintaining order and accessibility to files on a computer.");
}
else if (message.includes('what is computer input')) {
  speak("Computer input refers to the data or commands that are entered into a computer system by users or other devices. Input devices, such as keyboards, mice, touchscreens, and microphones, allow users to interact with computers and provide instructions or data for processing.");
}
else if (message.includes('what is computer output')) {
  speak("Computer output refers to the results or responses produced by a computer system as a result of processing input data or executing commands. Output devices, such as monitors, printers, speakers, and projectors, display or transmit information generated by computers for users to view, hear, or use.");
}
else if (message.includes('what is computer peripheral')) {
  speak("A computer peripheral is an external device or component connected to a computer system to provide additional functionality or input/output capabilities. Peripherals include devices such as keyboards, mice, monitors, printers, scanners, external storage drives, and network adapters, which extend the capabilities of a computer and enable users to interact with it.");
}
else if (message.includes('what is computer operating system')) {
  speak("A computer operating system (OS) is a software that manages computer hardware and provides common services for computer programs. It acts as an intermediary between users and computer hardware, allowing users to interact with the hardware and run applications. Examples of operating systems include Windows, macOS, Linux, and Unix.");
}
else if (message.includes('what is computer BIOS')) {
  speak("The Basic Input/Output System (BIOS) is a firmware interface that initializes and controls hardware components during the booting process of a computer. It performs essential tasks such as hardware initialization, system configuration, and power-on self-tests (POST), ensuring that the computer hardware is functioning correctly before loading the operating system.");
}
else if (message.includes('what is computer firmware')) {
  speak("Computer firmware is a type of software that is embedded into hardware devices to control their operation and provide basic functionality. It is stored in non-volatile memory, such as ROM (Read-Only Memory) or flash memory, and is responsible for initializing hardware components, executing low-level tasks, and interfacing with higher-level software.");
}
else if (message.includes('what is computer cache')) {
  speak("A computer cache is a small amount of high-speed memory that is used to temporarily store frequently accessed data or instructions for faster access by the CPU (Central Processing Unit). Caches help improve system performance by reducing the time it takes to retrieve data from slower storage devices, such as RAM or hard drives.");
}
else if (message.includes('what is computer firewall')) {
  speak("A computer firewall is a network security device or software that monitors and controls incoming and outgoing network traffic based on predetermined security rules. It acts as a barrier between a trusted internal network and untrusted external networks (such as the internet), allowing only authorized traffic to pass through and blocking or filtering potentially malicious traffic.");
}
else if (message.includes('what is computer encryption')) {
  speak("Computer encryption is the process of converting plaintext data into ciphertext to secure it from unauthorized access or interception. It uses cryptographic algorithms and keys to scramble the data, making it unreadable to anyone without the proper decryption key. Encryption is commonly used to protect sensitive information during transmission and storage.");
}
else if (message.includes('what is computer decryption')) {
  speak("Computer decryption is the process of converting ciphertext back into plaintext, thereby restoring the original data. It requires the use of the appropriate decryption key or algorithm to reverse the encryption process and make the data readable again.");
}
else if (message.includes('what is computer hacking')) {
  speak("Computer hacking is the unauthorized access, modification, or manipulation of computer systems or data for malicious purposes. Hackers use various techniques and tools to exploit vulnerabilities in software or networks, gain unauthorized access to systems, steal sensitive information, or disrupt computer operations.");
}
else if (message.includes('what is computer programming language')) {
  speak("A computer programming language is a formal language used to write instructions for a computer to execute. It provides a set of rules and syntax for expressing algorithms and data structures, allowing programmers to communicate with computers and develop software applications. Examples of programming languages include Python, Java, C++, and JavaScript.");
}
else if (message.includes('what is computer network topology')) {
  speak("Computer network topology refers to the layout or structure of a computer network, including the arrangement of its nodes (such as computers, servers, routers, and switches) and the connections between them. Common network topologies include bus, star, ring, mesh, and hybrid topologies, each with its own advantages and disadvantages.");
}
else if (message.includes('what is computer network protocol')) {
  speak("A computer network protocol is a set of rules and conventions that govern the communication and data exchange between devices on a computer network. Protocols define standards for encoding, transmitting, receiving, and interpreting data packets, ensuring compatibility and interoperability between different network devices and systems.");
}
else if (message.includes('what is computer network security')) {
  speak("Computer network security refers to the measures and practices used to protect computer networks from unauthorized access, misuse, modification, or disruption. It involves implementing security controls, such as firewalls, encryption, intrusion detection systems, and access controls, to safeguard network resources and data.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network topology')) {
  speak("Computer network topology refers to the layout or structure of a computer network, including the arrangement of its nodes (such as computers, servers, routers, and switches) and the connections between them. Common network topologies include bus, star, ring, mesh, and hybrid topologies, each with its own advantages and disadvantages.");
}
else if (message.includes('what is computer network protocol')) {
  speak("A computer network protocol is a set of rules and conventions that govern the communication and data exchange between devices on a computer network. Protocols define standards for encoding, transmitting, receiving, and interpreting data packets, ensuring compatibility and interoperability between different network devices and systems.");
}
else if (message.includes('what is computer network security')) {
  speak("Computer network security refers to the measures and practices used to protect computer networks from unauthorized access, misuse, modification, or disruption. It involves implementing security controls, such as firewalls, encryption, intrusion detection systems, and access controls, to safeguard network resources and data.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks.")
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network topology')) {
  speak("Computer network topology refers to the layout or structure of a computer network, including the arrangement of its nodes (such as computers, servers, routers, and switches) and the connections between them. Common network topologies include bus, star, ring, mesh, and hybrid topologies, each with its own advantages and disadvantages.");
}
else if (message.includes('what is computer network protocol')) {
  speak("A computer network protocol is a set of rules and conventions that govern the communication and data exchange between devices on a computer network. Protocols define standards for encoding, transmitting, receiving, and interpreting data packets, ensuring compatibility and interoperability between different network devices and systems.");
}
else if (message.includes('what is computer network security')) {
  speak("Computer network security refers to the measures and practices used to protect computer networks from unauthorized access, misuse, modification, or disruption. It involves implementing security controls, such as firewalls, encryption, intrusion detection systems, and access controls, to safeguard network resources and data.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network administration')) {
  speak("Computer network administration, also known as network management, is the process of overseeing and maintaining the operation, security, and performance of computer networks. It involves tasks such as configuring network devices, monitoring network traffic, troubleshooting connectivity issues, and implementing security measures.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is computer network architecture')) {
  speak("Computer network architecture refers to the design and structure of a computer network, including its components, protocols, and communication patterns. It encompasses the physical layout of network devices, the logical organization of network services, and the technologies used to connect and manage network resources.");
}
else if (message.includes('what is computer network infrastructure')) {
  speak("Computer network infrastructure refers to the hardware, software, and resources that enable the operation and communication of computer networks. It includes devices such as routers, switches, access points, cables, servers, and network operating systems, as well as network protocols, standards, and administration tools.");
}
else if (message.includes('what is a torque converter')) {
  speak("A torque converter is a type of fluid coupling used in automatic transmissions to transfer rotating power from the engine to the transmission. It allows the engine to continue running while the vehicle is stationary and multiplies torque during acceleration. It consists of a pump, turbine, and stator, which work together to transmit and modify the rotational force.");
}

else if (message.includes('what is a harmonic balancer')) {
  speak("A harmonic balancer, also known as a crankshaft damper, is a device connected to the front end of an engine's crankshaft. It helps reduce torsional vibration by absorbing and dissipating vibrations caused by the engine's firing pulses. This prolongs the life of the crankshaft and other engine components by preventing excessive vibration and potential damage.");
}

else if (message.includes('what is a dynamometer')) {
  speak("A dynamometer is a device used to measure force, torque, or power generated by an engine, motor, or other rotating prime mover. It can be used to test the performance and efficiency of engines, measure power output, and calibrate machinery. Dynamometers are commonly used in automotive and industrial applications for engine testing and research.");
}
else if (message.includes('what is a Chromebook')) {
  speak("A Chromebook is a laptop computer that runs on Google's Chrome OS operating system. Chromebooks are designed primarily for web-based tasks and cloud computing, with most applications and data stored online. They typically feature lightweight hardware, long battery life, and fast boot times.");
}

else if (message.includes('what is a workstation laptop')) {
  speak("A workstation laptop is a high-performance laptop designed for professional users who require powerful computing capabilities for demanding tasks such as 3D modeling, CAD/CAM, video editing, and scientific simulations. Workstation laptops feature top-of-the-line hardware components, including powerful processors, dedicated graphics cards, and ample RAM.");
}

else if (message.includes('what is a student laptop')) {
  speak("A student laptop is a laptop computer designed for students in educational settings. It typically features a balance of performance, portability, and affordability, with specifications suitable for tasks such as note-taking, research, writing papers, and multimedia consumption. Student laptops may also include features like long battery life and rugged construction.");
}

else if (message.includes('what is a budget laptop')) {
  speak("A budget laptop is a laptop computer that offers basic functionality at an affordable price point. Budget laptops are designed for everyday tasks such as web browsing, email, word processing, and multimedia playback. While they may not have the latest hardware or premium features, budget laptops provide good value for users on a tight budget.");
}

else if (message.includes('what is a refurbished laptop')) {
  speak("A refurbished laptop is a laptop computer that has been returned to the manufacturer or retailer, repaired if necessary, and restored to like-new condition. Refurbished laptops are often sold at a lower price than new laptops and may come with a limited warranty. They are a cost-effective option for users looking to save money on a laptop purchase.");
}


else if (message.includes('what is a bearing')) {
  speak("A bearing is a mechanical component that supports and reduces friction between moving parts within a machine or mechanism. It allows smooth rotation or linear motion while minimizing wear and preventing metal-to-metal contact. Bearings come in various types, including ball bearings, roller bearings, and plain bearings, each suited for specific applications and load conditions.");
}

else if (message.includes('what is an airfoil')) {
  speak("An airfoil, also known as an aerofoil, is a shape designed to generate lift when air flows over it. It is commonly used in the wings, blades, and sails of aircraft, helicopters, wind turbines, and other aerodynamic structures. The shape of an airfoil allows for differential pressure between the upper and lower surfaces, creating lift and enabling flight or efficient energy capture.");
}

else if (message.includes('what is a fluid coupling')) {
  speak("A fluid coupling is a hydrodynamic device used to transmit rotational power between shafts through a fluid medium, usually oil. It allows for smooth and flexible transmission of power, absorbing shock loads and providing controlled acceleration. Fluid couplings are commonly used in automotive transmissions, industrial machinery, and marine applications.");
}

else if (message.includes('what is an expansion joint')) {
  speak("An expansion joint is a mechanical device used to accommodate thermal expansion and contraction in structures, piping systems, and machinery. It allows for movement and flexibility, preventing damage caused by temperature changes, vibrations, or other dynamic forces. Expansion joints are commonly used in bridges, buildings, pipelines, and industrial equipment.");
}
else if (message.includes('who is the chief minister of andhra pradesh')) {
  speak("mister.........nara charababu garu is the chief minister of andra pradesh.");
}
else if (message.includes('who is the information technology minister of andhra pradesh')) {
  speak("mister.........nara lokesh garu is the information technology minister of andra pradesh.");
}
else if (message.includes('who is the health minister of andhra pradesh')) {
  speak("mister.........Satya Kumar garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the deputy chief minister of andhra pradesh')) {
  speak("mister.........Konidala Pawan Kalyan garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the deputy agriculture minister of andhra pradesh')) {
  speak("mister.........Kinjarapu Atchannaidu garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the mines minister of andhra pradesh')) {
  speak("mister......... Kollu Ravindra garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the food and civil supplies minister of andhra pradesh')) {
  speak("mister.........Nadendla Manohar garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the urban development minister of andhra pradesh')) {
  speak("mister.........Ponguru Narayana garu is the health minister of andra pradesh.");
}
else if (message.includes('who is the urban development minister of andhra pradesh')) {
  speak("Mr. Kolusu Parthasarathy is the Urban Development Minister of Andhra Pradesh.");
}
else if (message.includes('who is the health minister of andhra pradesh')) {
  speak("Mr. Satya Kumar Yadav is the Health Minister of Andhra Pradesh.");
} 
else if (message.includes('who is the water resources development minister of andhra pradesh')) {
  speak("Dr. Nimmala Ramanaidu is the Water Resources Development Minister of Andhra Pradesh.");
}
else if (message.includes('who is the endowments minister of andhra pradesh')) {
  speak("Mr. Anam Ramnarayana Reddy is the Endowments Minister of Andhra Pradesh.");
} 
else if (message.includes('who is the law and justice minister of andhra pradesh')) {
  speak("Mr. Nasyam Mohammed Farook is the Law and Justice Minister of Andhra Pradesh.");
} 
else if (message.includes('who is the women and child welfare minister of andhra pradesh')) {
  speak("Ms. Gummadi Sandhya Rani is the Women and Child Welfare Minister of Andhra Pradesh.");
} 
else if (message.includes('who is the finance minister of andhra pradesh')) {
  speak("Mr. Payyavula Keshav is the Finance Minister of Andhra Pradesh.");
} 
else if (message.includes('who is the revenue minister of andhra pradesh')) {
  speak("Mr. Anagani Satya Prasad is the Revenue Minister of Andhra Pradesh.");
}
else if (message.includes('who is the minister of electronics and information technology of india')) {
  speak("Mr. Ashwini Vaishnaw is the Minister of Electronics and Information Technology of India.");
}
        else if(message.includes("open google")){
        window.open("https://google.com", "_blank");
        speak("Opening Google...")
    }
    else if(message.includes("open youtube")){
        window.open("https://youtube.com", "_blank");
        speak("Opening Youtube...")
    }
    
    else if(message.includes("instagram")){
        window.open("https://www.instagram.com/", "_blank");
        speak("Opening Instagram...")
    }
    else if(message.includes("open facebook")){
        window.open("https://www.facebook.com", "_blank");
        speak("Opening facebook...")
    }
    else if (message.includes("open whatsapp")) {
 window.open("https://web.whatsapp.com//", "_blank");
 speak("Opening whatsapp...")
}
    

    else if(message.includes('what is') || message.includes('who is') || message.includes('what are')) {
        window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
        const finalText = "This is what i found on internet regarding " + message;
	    speak(finalText);
  
    }

    else if(message.includes('wikipedia')) {
        window.open(`https://en.wikipedia.org/wiki/${message.replace("wikipedia", "")}`, "_blank");
        const finalText = "This is what i found on wikipedia regarding " + message;
        speak(finalText);
    }

    else if(message.includes('time')) {
        const time = new Date().toLocaleString(undefined, {hour: "numeric", minute: "numeric"})
        const finalText = time;
        speak(finalText);
    }

    else if(message.includes('date')) {
        const date = new Date().toLocaleString(undefined, {month: "short", day: "numeric"})
        const finalText = date;
        speak(finalText);
    }

    else if(message.includes('calculator')) {
        window.open('Calculator:///')
        const finalText = "Opening Calculator";
        speak(finalText);
    }else if (message.includes('notepad')) {
 window.open('notepad:///');
 finalText = "Opening Notepad";
 speak(finalText);
}
else if (message.includes('paint')) {
 window.open('mspaint:///');
 finalText = "Opening Paint";
 speak(finalText);
}
else if (message.includes('file explorer')) {
 window.open('explorer:///');
 finalText = "Opening File Explorer";
 speak(finalText);
}
else if (message.includes('settings')) {
 window.open('ms-settings:///');
 finalText = "Opening Settings";
 speak(finalText);
}
else if (message.includes('control panel')) {
 window.open('Control Panel:///');
 finalText = "Opening Control Panel";
 speak(finalText);
}
else if (message.includes('cmd') || message.includes('command prompt')) {
 window.open('cmd:///');
 finalText = "Opening Command Prompt";
 speak(finalText);
}
else if (message.includes('powershell')) {
 window.open('powershell:///');
 finalText = "Opening PowerShell";
 speak(finalText);
}
else if (message.includes('task manager')) {
 window.open('taskmgr:///');
 finalText = "Opening Task Manager";
 speak(finalText);
}
else if (message.includes('wordpad')) {
 window.open('wordpad:///');
 finalText = "Opening WordPad";
 speak(finalText);
}
else if (message.includes('magnifier')) {
 window.open('magnify:///');
 finalText = "Opening Magnifier";
 speak(finalText);
}
else if (message.includes('snipping tool')) {
 window.open('snippingtool:///');
 finalText = "Opening Snipping Tool";
 speak(finalText);
}
else if (message.includes('camera')) {
 window.open('microsoft.windows.camera:///');
 finalText = "Opening Camera";
 speak(finalText);
}
else if (message.includes('calendar')) {
 window.open('outlookcal:///');
 finalText = "Opening Calendar";
 speak(finalText);
}
else if (message.includes('clock') || message.includes('alarm')) {
 window.open('ms-clock:///');
 finalText = "Opening Clock";
 speak(finalText);
}
else if (message.includes('mail')) {
 window.open('mailto:');
 finalText = "Opening Mail";
 speak(finalText);
}
else if (message.includes('voice recorder')) {
 window.open('ms-callrecording:///');
 finalText = "Opening Voice Recorder";
 speak(finalText);
}
else if (message.includes('maps')) {
 window.open('bingmaps:///');
 finalText = "Opening Maps";
 speak(finalText);
}
else if (message.includes('photos')) {
 window.open('ms-photos:///');
 finalText = "Opening Photos";
 speak(finalText);
}
else if (message.includes('weather')) {
 window.open('msnweather:///');
 finalText = "Opening Weather";
 speak(finalText);
}
else if (message.includes('movies and tv')) {
 window.open('mswindowsvideo:///');
 finalText = "Opening Movies & TV";
 speak(finalText);
}
else if (message.includes('groove music') || message.includes('music player')) {
 window.open('mswindowsmusic:///');
 finalText = "Opening Groove Music";
 speak(finalText);
}
else if (message.includes('edge')) {
 window.open('microsoft-edge:///');
 finalText = "Opening Microsoft Edge";
 speak(finalText);
}
else if (message.includes('skype')) {
 window.open('skype:///');
 finalText = "Opening Skype";
 speak(finalText);
}
else if (message.includes('onenote')) {
 window.open('onenote:///');
 finalText = "Opening OneNote";
 speak(finalText);
}
else if (message.includes('store') || message.includes('microsoft store')) {
 window.open('ms-windows-store:///');
 finalText = "Opening Microsoft Store";
 speak(finalText);
}
else if (message.includes('remote desktop')) {
 window.open('mstsc:///');
 finalText = "Opening Remote Desktop Connection";
 speak(finalText);
}
else if (message.includes('disk management')) {
 window.open('diskmgmt.msc');
 finalText = "Opening Disk Management";
speak(finalText);
}
else if (message.includes('device manager')) {
 window.open('devmgmt.msc');
 finalText = "Opening Device Manager";
 speak(finalText);
}
else if (message.includes('event viewer')) {
 window.open('eventvwr.msc');
 finalText = "Opening Event Viewer";
 speak(finalText);
}
else if (message.includes('services')) {
 window.open('services.msc');
 finalText = "Opening Services";
 speak(finalText);
}
else if (message.includes('resource monitor')) {
 window.open('resmon');
 finalText = "Opening Resource Monitor";
 speak(finalText);
}
else if (message.includes('system information')) {
 window.open('msinfo32');
 finalText = "Opening System Information";
 speak(finalText);
}
else if (message.includes('performance monitor')) {
 window.open('perfmon');
 finalText = "Opening Performance Monitor";
 speak(finalText);
}
else if (message.includes('registry editor')) {
 window.open('regedit');
 finalText = "Opening Registry Editor";
 speak(finalText);
}
else if (message.includes('task scheduler')) {
 window.open('taskschd.msc');
 finalText = "Opening Task Scheduler";
 speak(finalText);
}
else if (message.includes('character map')) {
 window.open('charmap');
 finalText = "Opening Character Map";
 speak(finalText);
}
else if (message.includes('disk cleanup')) {
 window.open('cleanmgr');
 finalText = "Opening Disk Cleanup";
 speak(finalText);
}
else if (message.includes('defragment and optimize drives')) {
 window.open('dfrgui');
 finalText = "Opening Defragment and Optimize Drives";
 speak(finalText);
}
else if (message.includes('windows defender')) {
 window.open('windowsdefender://');
 finalText = "Opening Windows Defender Security Center";
 speak(finalText);
}
else if (message.includes('network connections')) {
 window.open('ncpa.cpl');
 finalText = "Opening Network Connections";
 speak(finalText);
}
else if (message.includes('mouse settings')) {
 window.open('main.cpl');
 finalText = "Opening Mouse Settings";
 speak(finalText);
}
else if (message.includes('sound settings')) {
 window.open('mmsys.cpl');
 finalText = "Opening Sound Settings";
 speak(finalText);
}
else if (message.includes('system properties')) {
 window.open('sysdm.cpl');
 finalText = "Opening System Properties";
 speak(finalText);
}
    

    else {
      window.open(`https://www.google.com/search?q=${message.replace(" ", "+")}`, "_blank");
      const finalText = "I found some information for " + message + " on google";
      speak(finalText);
    }
    }