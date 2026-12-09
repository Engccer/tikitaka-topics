// build.py가 생성한다. 직접 고치지 말 것.
var TOPICS = [
 {
  "num": 4,
  "category": "농담",
  "title": "Dad Jokes",
  "paragraph": "What do you call a fake noodle? An impasta! This is a \"dad joke.\" Dad jokes are short, silly jokes that often use word play. People call them dad jokes because many fathers love telling them, even when their children don't laugh. Here are two more. Why don't eggs tell jokes? Because they would crack each other up. What did the ocean say to the beach? Nothing, it just waved. When people hear dad jokes, they often groan, but they still smile. Korea has similar jokes, called \"ajae gag.\" Do you know any good ones?",
  "words": [
   [
    "fake",
    "가짜의"
   ],
   [
    "impasta",
    "impostor(사기꾼) + pasta 말장난"
   ],
   [
    "word play",
    "말장난"
   ],
   [
    "crack up",
    "빵 터지게 웃기다 (crack: 깨지다)"
   ],
   [
    "wave",
    "손을 흔들다 / 파도"
   ],
   [
    "groan",
    "끙 소리를 내다"
   ]
  ],
  "questions": [
   "Which joke was the funniest?",
   "Does anyone in your family tell dad jokes?",
   "Can you make a joke in English or Korean?"
  ]
 },
 {
  "num": 5,
  "category": "현안 이슈",
  "title": "Phones in the Classroom",
  "paragraph": "Since March 2026, a new law in Korea has limited the use of smartphones during class. Students can use their phones only for special reasons, such as learning activities or emergencies. Some people say this is a good rule. Without phones, students can focus on lessons and talk with their friends more during breaks. Others think phones are useful tools for learning, for example, for searching for information or using English apps. Some students also say they feel nervous without their phones. What do you think? Should our phones stay in our bags or in our hands?",
  "words": [
   [
    "limit",
    "제한하다"
   ],
   [
    "emergency",
    "비상 상황"
   ],
   [
    "focus on",
    "~에 집중하다"
   ],
   [
    "nervous",
    "불안한, 초조한"
   ]
  ],
  "questions": [
   "How many hours a day do you use your phone?",
   "Do you feel nervous without your phone?",
   "Is the new rule a good idea?"
  ]
 },
 {
  "num": 7,
  "category": "신체·액티비티",
  "title": "Running Crews",
  "paragraph": "These days, running is very popular among young people in Korea. Many people join \"running crews,\" groups that run together in parks or along the Han River at night. They say running with others is more fun, and they don't want to quit easily. After running, they often take photos and post them on social media. Some people even wear special running clothes and shoes to look cool. However, some people walking in parks complain that big running groups take up the whole path. Do you like running? What is your favorite way to move your body?",
  "words": [
   [
    "popular",
    "인기 있는"
   ],
   [
    "crew",
    "무리, 팀"
   ],
   [
    "quit",
    "그만두다"
   ],
   [
    "complain",
    "불평하다"
   ],
   [
    "path",
    "길"
   ]
  ],
  "questions": [
   "Do you like running? Why or why not?",
   "What is your favorite sport or exercise?",
   "Is it more fun to exercise alone or with others?"
  ]
 },
 {
  "num": 8,
  "category": "현안 이슈",
  "title": "A Social Media Ban for Teens",
  "paragraph": "In December 2025, Australia started a new law. Children under 16 cannot have accounts on social media apps like TikTok, Instagram, and Snapchat. If the companies do not follow the law, they must pay huge fines. The government says social media can hurt teenagers' mental health and sleep. Many parents agree. But some teenagers say social media helps them talk with friends and learn new things. They also say they can find other ways to get online. Now other countries, including some in Europe, are thinking about similar rules. Should Korea have a law like this?",
  "words": [
   [
    "account",
    "계정"
   ],
   [
    "fine",
    "벌금"
   ],
   [
    "mental health",
    "정신 건강"
   ],
   [
    "similar",
    "비슷한"
   ]
  ],
  "questions": [
   "Which social media apps do you use?",
   "Is social media good or bad for teenagers?",
   "Should Korea ban social media for students under 16?"
  ]
 },
 {
  "num": 10,
  "category": "과학·기술",
  "title": "AI Homework Helper",
  "paragraph": "Today, many students use AI chatbots to study. AI can explain math problems, check English grammar, and even write a whole essay in a few seconds. This is very helpful when you don't understand something. However, some teachers worry that students will stop thinking for themselves. If AI writes your homework, did you really learn anything? Also, AI sometimes gives wrong answers with great confidence. So many people say we should use AI like a good tutor, not like a machine that does our work for us. How do you use AI for school?",
  "words": [
   [
    "explain",
    "설명하다"
   ],
   [
    "essay",
    "에세이, 글"
   ],
   [
    "for themselves",
    "스스로"
   ],
   [
    "confidence",
    "자신감"
   ],
   [
    "tutor",
    "개인 교사"
   ]
  ],
  "questions": [
   "Have you ever used AI for homework?",
   "When is AI helpful, and when is it not?",
   "Should students be allowed to use AI for homework?"
  ]
 },
 {
  "num": 11,
  "category": "현안 이슈",
  "title": "Food Delivery and Trash",
  "paragraph": "Ordering food with a phone app is fast and easy. In just thirty minutes, chicken or tteokbokki arrives at your door. But have you ever looked at the trash after a delivery meal? There are plastic containers, plastic bags, small sauce cups, and chopsticks. Much of this plastic is hard to recycle because it is dirty with food. Some apps now let you choose \"no spoons or chopsticks,\" and some restaurants use paper boxes. These are small changes, but they can help. How often does your family order food, and what can we do to make less trash?",
  "words": [
   [
    "delivery",
    "배달"
   ],
   [
    "container",
    "용기, 그릇"
   ],
   [
    "recycle",
    "재활용하다"
   ],
   [
    "trash",
    "쓰레기"
   ]
  ],
  "questions": [
   "How often does your family order delivery food?",
   "What is your favorite delivery food?",
   "How can we make less trash?"
  ]
 },
 {
  "num": 12,
  "category": "상상",
  "title": "One Superpower",
  "paragraph": "Imagine you wake up tomorrow with one superpower. Maybe you can fly to school in five minutes. Maybe you can become invisible and walk around without anyone seeing you. Or maybe you can read other people's minds. It sounds exciting, but every power has a problem. If you can fly, you might get cold and wet on rainy days. If you can read minds, you might hear things you don't want to hear. So choosing a superpower is not as easy as it seems. Which power would you choose, and what would you do with it?",
  "words": [
   [
    "superpower",
    "초능력"
   ],
   [
    "invisible",
    "보이지 않는, 투명한"
   ],
   [
    "read minds",
    "마음을 읽다"
   ],
   [
    "as easy as it seems",
    "보이는 것만큼 쉬운"
   ]
  ],
  "questions": [
   "Which superpower would you choose?",
   "What problem could your power have?",
   "Would you use it to help others or yourself?"
  ]
 },
 {
  "num": 13,
  "category": "한국 문화",
  "title": "The First Snow",
  "paragraph": "In Korea, the first snow of the year feels special. People send messages to their friends, take photos, and make promises like \"Let's meet on the day of the first snow.\" There is also an old saying. If the red color from balsam flowers on your fingernails lasts until the first snow, your love will come true. In some countries, people don't care much about the first snow because it snows a lot there. In other places, people never see snow at all. What do you usually do when it snows?",
  "words": [
   [
    "promise",
    "약속"
   ],
   [
    "saying",
    "속담, 말"
   ],
   [
    "balsam flower",
    "봉숭아"
   ],
   [
    "fingernail",
    "손톱"
   ],
   [
    "come true",
    "이루어지다"
   ]
  ],
  "questions": [
   "When did you see snow for the first time this year?",
   "What do you do on snowy days?",
   "Do you believe the balsam flower saying?"
  ]
 },
 {
  "num": 14,
  "category": "일상",
  "title": "Ready for High School?",
  "paragraph": "In a few months, you will be a high school student. You will meet new friends, new teachers, and new subjects. Some of you feel excited, but others feel worried. Will the classes be too difficult? Will I make friends easily? Will I still have time for my hobbies? Many high school students say the first month is the hardest, but things get better after that. They also say good sleep habits and a few close friends help a lot. What are you most excited about, and what are you most worried about?",
  "words": [
   [
    "subject",
    "과목"
   ],
   [
    "worried",
    "걱정하는"
   ],
   [
    "habit",
    "습관"
   ],
   [
    "close friend",
    "친한 친구"
   ]
  ],
  "questions": [
   "What are you most excited about in high school?",
   "What are you most worried about?",
   "What advice would you give to new middle school students?"
  ]
 },
 {
  "num": 15,
  "category": "일상",
  "title": "Our School Festival",
  "paragraph": "Festival season is here! At many Korean schools, students work hard for weeks to get ready for one big day. Some students sing or dance on stage. Others make posters, run game booths, or help behind the stage. When the lights go out and the music starts, the whole school begins to cheer. Even quiet students sometimes surprise everyone with an amazing show. But not everyone wants to be a star. Some people are happy just to sit with their friends and clap. Are you a performer, a helper, or a happy audience member?",
  "words": [
   [
    "booth",
    "부스"
   ],
   [
    "behind the stage",
    "무대 뒤에서"
   ],
   [
    "cheer",
    "환호하다"
   ],
   [
    "performer",
    "공연하는 사람"
   ],
   [
    "audience",
    "관객"
   ]
  ],
  "questions": [
   "What is the best part of a school festival?",
   "Would you like to perform on stage? Why or why not?",
   "If you could run a booth, what would it be?"
  ]
 },
 {
  "num": 16,
  "category": "현안 이슈",
  "title": "Word of the Year",
  "paragraph": "Every winter, big English dictionaries choose a \"Word of the Year.\" The word shows what people thought and talked about that year. In 2026, Cambridge Dictionary chose a very simple word: \"human.\" In a world full of AI, people are thinking more about what makes us human. Merriam-Webster, an American dictionary, chose \"doomscrolling.\" It means spending too much time on your phone, reading bad news that makes you sad or angry. One word is warm, and the other is a little dark. If you could choose one word for your year, what would it be?",
  "words": [
   [
    "dictionary",
    "사전"
   ],
   [
    "human",
    "인간, 인간적인"
   ],
   [
    "doomscrolling",
    "우울한 소식을 끝없이 넘겨 보는 것 (doom: 불행한 운명)"
   ],
   [
    "spend time",
    "시간을 보내다"
   ]
  ],
  "questions": [
   "Which word do you like better, \"human\" or \"doomscrolling\"?",
   "What new word or slang did you use a lot this year?",
   "What is your own word of the year? Why?"
  ]
 },
 {
  "num": 17,
  "category": "신체·액티비티",
  "title": "A Real Snowball Fight",
  "paragraph": "Did you know that a snowball fight can be a real sport? In Japan, it is called yukigassen, which means \"snow battle.\" Two teams of seven players wear helmets and hide behind walls of snow. Each team gets 90 snowballs for one three-minute set. If a snowball hits you, you are out. You can also win by taking the other team's flag. The first tournament was held in 1989 in a small town in Hokkaido. Now people play it in other countries, too. Some fans even hope to see it at the Olympics! Would you join a team?",
  "words": [
   [
    "snowball fight",
    "눈싸움"
   ],
   [
    "battle",
    "전투"
   ],
   [
    "helmet",
    "헬멧"
   ],
   [
    "flag",
    "깃발"
   ],
   [
    "tournament",
    "대회"
   ]
  ],
  "questions": [
   "When was your last snowball fight?",
   "Would you be good at yukigassen? Why or why not?",
   "What is your favorite winter activity?"
  ]
 },
 {
  "num": 18,
  "category": "한국 문화",
  "title": "Dongji and Red Bean Porridge",
  "paragraph": "This year, December 22 is Dongji, the day with the longest night of the year. On this day, Koreans eat patjuk, a warm red bean porridge with small, round rice balls. Long ago, people believed that bad spirits hated the color red. So they ate patjuk and even put some around the house to keep the spirits away. Dongji was also called \"Little Seollal,\" because the days start to get longer again after it. Some people like their patjuk sweet, but others like it salty. Which do you like better? What will you do on the longest night?",
  "words": [
   [
    "porridge",
    "죽"
   ],
   [
    "red bean",
    "팥"
   ],
   [
    "spirit",
    "귀신, 영혼"
   ],
   [
    "keep away",
    "가까이 오지 못하게 하다"
   ],
   [
    "salty",
    "짭짤한"
   ]
  ],
  "questions": [
   "Do you like patjuk? Do you eat it sweet or salty?",
   "What food do you want to eat on a cold day?",
   "What would you do if the night were 24 hours long?"
  ]
 },
 {
  "num": 19,
  "category": "농담",
  "title": "Christmas Cracker Jokes",
  "paragraph": "What do you get when you cross a snowman with a vampire? Frostbite! You can find jokes like this inside a Christmas cracker in the UK. It is not a snack. It is a paper tube that two people pull together. It opens with a loud \"bang!\" Inside, there is a paper crown, a small gift, and a really bad joke. Here is another one. What do elves learn at school? The elf-abet! The jokes are so bad that the whole family groans together, and that is the fun part. Can you make a funny winter joke?",
  "words": [
   [
    "cross A with B",
    "A와 B를 섞다"
   ],
   [
    "frostbite",
    "동상 (frost: 서리, bite: 물기)"
   ],
   [
    "tube",
    "통, 관"
   ],
   [
    "crown",
    "왕관"
   ],
   [
    "elf-abet",
    "elf(요정) + alphabet 말장난"
   ],
   [
    "groan",
    "끙 소리를 내다"
   ]
  ],
  "questions": [
   "Which joke was funnier?",
   "What small gift would you put in a Christmas cracker?",
   "Can you make a winter joke in English or Korean?"
  ]
 },
 {
  "num": 20,
  "category": "영미권 문화",
  "title": "The White Elephant Game",
  "paragraph": "Many Americans play a funny gift game at Christmas parties. It is called \"White Elephant.\" First, everyone brings one wrapped gift. It is usually cheap, strange, or silly. Then each person picks a number. Number one opens a gift. Number two can open a new gift or steal the first one! The game goes on until everyone has a gift. You might get a nice mug, or you might go home with one giant sock. Nobody knows what is inside, so people laugh a lot. If our class played this game, what gift would you bring?",
  "words": [
   [
    "wrapped",
    "포장된"
   ],
   [
    "silly",
    "우스꽝스러운"
   ],
   [
    "steal",
    "빼앗다, 훔치다"
   ],
   [
    "giant",
    "거대한"
   ]
  ],
  "questions": [
   "What is the strangest gift you have ever gotten?",
   "What funny gift would you bring to this game?",
   "Is it okay to steal a gift from your best friend in the game?"
  ]
 },
 {
  "num": 21,
  "category": "동양 문화",
  "title": "Fried Chicken for Christmas",
  "paragraph": "What do people eat on Christmas? In Japan, many families eat fried chicken! It started in 1974, when KFC Japan began to sell special chicken meals with the message \"Kentucky for Christmas.\" Turkey was hard to find in Japan, so chicken was a good choice. The idea became a big hit. Now some people order their chicken weeks before Christmas, and others wait in long lines. Outside the stores, you can even see Colonel Sanders in a Santa suit. Many people also eat a white cake with strawberries. What is the perfect Christmas dinner for you?",
  "words": [
   [
    "message",
    "메시지, 문구"
   ],
   [
    "turkey",
    "칠면조"
   ],
   [
    "hit",
    "큰 인기를 얻은 것"
   ],
   [
    "wait in line",
    "줄을 서서 기다리다"
   ],
   [
    "Santa suit",
    "산타 옷"
   ]
  ],
  "questions": [
   "What does your family eat on Christmas?",
   "Would you order chicken weeks before Christmas?",
   "What is your perfect Christmas dinner?"
  ]
 },
 {
  "num": 22,
  "category": "현안 이슈",
  "title": "A 600,000 Won Cake",
  "paragraph": "How much would you pay for a Christmas cake? This year, one hotel in Seoul is selling a cake for 600,000 won! It is made with special wine and white truffles. Last year, the most expensive cake there was 500,000 won. Some people say it is too much money for a cake. They would rather buy a small cake from a bakery or make one at home. Others say it is a special gift for a special day, and it looks great in photos. Is an expensive cake worth the money? What makes a cake really special?",
  "words": [
   [
    "expensive",
    "비싼"
   ],
   [
    "truffle",
    "트러플, 송로버섯"
   ],
   [
    "would rather",
    "차라리 ~하겠다"
   ],
   [
    "bakery",
    "빵집"
   ],
   [
    "worth the money",
    "그 돈을 쓸 가치가 있는"
   ]
  ],
  "questions": [
   "How much would you pay for a Christmas cake?",
   "Why do some people buy very expensive cakes?",
   "What would you do with 600,000 won this Christmas?"
  ]
 },
 {
  "num": 23,
  "category": "과학·기술",
  "title": "Where Is Santa Now?",
  "paragraph": "On December 24, you can follow Santa on a map! NORAD, a group that watches the sky over North America, shows Santa's trip online every year. The story began in 1955. A store put a phone number for Santa in a newspaper, but a child's call went to a military office by mistake. The officer there was surprised, but he was kind. He and his team started to tell children where Santa was. Now millions of people visit the website every Christmas. It is serious technology with a warm heart. When did you stop believing in Santa, or do you still believe?",
  "words": [
   [
    "follow",
    "따라가다"
   ],
   [
    "military",
    "군대의"
   ],
   [
    "by mistake",
    "실수로"
   ],
   [
    "officer",
    "장교"
   ],
   [
    "serious",
    "진지한"
   ],
   [
    "believe in",
    "~의 존재를 믿다"
   ]
  ],
  "questions": [
   "Did you believe in Santa when you were young?",
   "What would you say if a child called you and asked for Santa?",
   "Should parents tell children the truth about Santa?"
  ]
 },
 {
  "num": 24,
  "category": "상상",
  "title": "Santa for One Night",
  "paragraph": "Imagine this. It is December 24, and your phone rings. It is Santa! He has a bad cold, and he needs you to do his job tonight. You get a red suit, a big bag, and nine reindeer. You have only one night to visit homes all over the world. But there are some problems. Many apartments don't have chimneys. Some dogs bark loudly. And there are cookies and milk in every house. How many can you eat? At the end of the night, you can give one special gift to anyone. Who would you choose, and what would you give?",
  "words": [
   [
    "have a cold",
    "감기에 걸리다"
   ],
   [
    "reindeer",
    "순록"
   ],
   [
    "chimney",
    "굴뚝"
   ],
   [
    "bark",
    "짖다"
   ]
  ],
  "questions": [
   "How would you get into an apartment without a chimney?",
   "Who would get your special gift? What would it be?",
   "Would you take the job every year?"
  ]
 },
 {
  "num": 25,
  "category": "기타 문화",
  "title": "Twelve Grapes at Midnight",
  "paragraph": "How do people in Spain welcome the new year? They eat grapes, very quickly! On December 31, families and friends get together and wait for midnight. When the clock rings twelve times, they eat one grape with each bell. People say the twelve grapes bring good luck for the twelve months of the new year. It sounds easy, but it is not. The bells ring every few seconds, so many people end up with a mouth full of grapes. They try not to laugh, but they usually do. What would you eat twelve of for good luck?",
  "words": [
   [
    "grape",
    "포도"
   ],
   [
    "midnight",
    "자정"
   ],
   [
    "good luck",
    "행운"
   ],
   [
    "end up with",
    "결국 ~하게 되다"
   ],
   [
    "mouth full of",
    "~로 가득 찬 입"
   ]
  ],
  "questions": [
   "Could you eat twelve grapes that quickly?",
   "What food would you choose instead of grapes?",
   "What do you usually do on the last night of the year?"
  ]
 },
 {
  "num": 26,
  "category": "한국 문화",
  "title": "The Bell and the First Sunrise",
  "paragraph": "On the last night of the year, many Koreans stay up late. At midnight, the big bell at Bosingak in Seoul rings 33 times. In the Joseon period, a bell rang 33 times early in the morning to open the city gates. Now the sound opens a new year. Some people go there with their families, and others watch it on TV. A few hours later, many people go to the beach or climb a mountain in the cold. They want to see the first sunrise and make a wish. Would you get up early for the first sunrise?",
  "words": [
   [
    "stay up late",
    "늦게까지 깨어 있다"
   ],
   [
    "period",
    "시대"
   ],
   [
    "gate",
    "문"
   ],
   [
    "sunrise",
    "해돋이"
   ],
   [
    "make a wish",
    "소원을 빌다"
   ]
  ],
  "questions": [
   "Do you stay up until midnight on December 31?",
   "Where would you like to see the first sunrise?",
   "What is your wish for 2027?"
  ]
 },
 {
  "num": 27,
  "category": "영미권 문화",
  "title": "New Year's Resolutions",
  "paragraph": "\"This year, I will exercise every day!\" In many English-speaking countries, people make promises to themselves on January 1. They are called New Year's resolutions. Popular ones are to exercise more, save money, and use the phone less. The problem is that many people give up quickly. There is even a funny name for a day in January: \"Quitter's Day.\" Koreans have a similar expression, \"jaksim samil,\" which means a plan that lasts only three days. Experts say small goals are easier to keep. So instead of \"I will read 100 books,\" try \"I will read five pages a day.\" What is your small goal for 2027?",
  "words": [
   [
    "resolution",
    "다짐, 결심"
   ],
   [
    "give up",
    "포기하다"
   ],
   [
    "quitter",
    "쉽게 포기하는 사람"
   ],
   [
    "expert",
    "전문가"
   ],
   [
    "goal",
    "목표"
   ]
  ],
  "questions": [
   "Did you make any plans last January? Did you keep them?",
   "Why do people give up so quickly?",
   "What is one small goal for 2027?"
  ]
 },
 {
  "num": 28,
  "category": "일상",
  "title": "The Last Day of Middle School",
  "paragraph": "December 31 is the last day of the year. It is also our graduation day! Three years ago, you walked into this school for the first time. Maybe your uniform was too big, and you didn't know anyone. Now you know every corner of this building, and you have many stories with your friends. On graduation day, people give flowers, take lots of photos, and eat something delicious with their families. Some students cry, and others can't stop smiling. Before you leave, is there anyone you want to thank? What will you say to your friends on the last day?",
  "words": [
   [
    "graduation",
    "졸업"
   ],
   [
    "uniform",
    "교복"
   ],
   [
    "corner",
    "구석"
   ],
   [
    "delicious",
    "맛있는"
   ]
  ],
  "questions": [
   "What is your best memory of middle school?",
   "Who do you want to thank? Why?",
   "What do you want to eat after the graduation ceremony?"
  ]
 }
];
