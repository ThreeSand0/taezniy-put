window.VN_SCENARIO = {
  title: "Таежный путь",
  maxScore: 60,
  start: "intro",
  nodes: {
    intro: {
      steps: [
        { type: "bg", id: "scene1" },
        { type: "char", id: null },
        {
          type: "say",
          text: "Здравствуй, дорогой читатель! Сегодня вам предстоит примерить на себя роль путешественника, исследователя и первопроходца. Ваше путешествие пройдет в таежных лесах Приморского края. На своем пути вы повстречаете хранителей этих земель и их коренных жителей. Вам предоставлена возможность познакомиться с их бытом, культурой и верованиями. А то, как вы пройдете этот путь, зависит только от вас. Удачи, выбирайте сердцем!"
        },
        {
          type: "say",
          text: "Ваш путь начинается у берегов реки Уссури, там вы встречаете своего первого проводника."
        },
        { type: "bg", id: "scene4" },
        {
          type: "say",
          text: "Берег реки Уссури. Вечер. Перед вами костер, за ним — высокие скалы и стена хвойного леса, окутанная синим туманом."
        },
        { type: "bg", id: "scene4" },
        { type: "char", id: "yanseli3" },
        {
          type: "say",
          text: "К вам подходит ваш знакомый — Сулунгу. Он одет в нанайский традиционный кафтан, расшитый спиральными орнаментами. На поясе — два ножа: охотничий и кривой бытовой."
        },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Тайга сегодня открыла уши. Она ждет, с какими словами ты придешь к ее очагу."
        },
        {
          type: "choice",
          question: "Как поприветствовать Сулунгу?",
          options: [
            { text: "«Бачигоапу, Сулунгу!» (Здравствуйте/Как живете?)", next: "greet_1", score: 10 },
            { text: "«Добрый вечер, Сулунгу».", next: "greet_2", score: 5 },
            { text: "Молча сесть рядом.", next: "greet_3", score: 0 }
          ]
        }
      ]
    },

    greet_1: {
      steps: [
        { type: "char", id: "yanseli18" },
        { type: "say", text: "Сулунгу одобрительно кивает." }
      ],
      next: "fire_intro"
    },

    greet_2: {
      steps: [
        { type: "char", id: "yanseli18" },
        { type: "say", text: "Старик отвечает вежливо, но отстраненно." }
      ],
      next: "fire_intro"
    },

    greet_3: {
      steps: [
        { type: "char", id: "yanseli17" },
        { type: "say", text: "Сулунгу хмурится." },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "В лесу тишина — это уважение, но гость должен подать голос."
        }
      ],
      next: "fire_intro"
    },

    fire_intro: {
      steps: [
        { type: "bg", id: "scene4" },
        { type: "char", id: "yanseli3" },
        { type: "say", text: "Сулунгу начинает готовить костер." },
        { type: "char", id: "yanseli8" },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Огонь — старый человек. Он всегда голоден. Если не угостишь его, он не согреет твою душу, а лишь обожжет руки. У тебя есть что-то для Подя?"
        },
        {
          type: "choice",
          question: "Что предложить огню?",
          options: [
            { text: "Бросить в огонь юколы", next: "fire_1", score: 10 },
            { text: "Бросить в огонь рыбью кость", next: "fire_2", score: 0 },
            { text: "«Расскажи мне о нем, Сулунгу»", next: "fire_3", score: 5 }
          ]
        }
      ]
    },

    fire_1: {
      steps: [
        { type: "bg", id: "scene4" },
        { type: "char", id: "yanseli8" },
        {
          type: "say",
          text: "Вы бросаете кусочек юколы в костер со словами: «Кя, Подя! Не обижайся, угощаю тебя чем могу!»"
        },
        { type: "bg", id: "scene9_10" },
        { type: "char", id: "yanseli6" },
        {
          type: "say",
          text: "Пламя вспыхивает ярко-синим. Сулунгу улыбается."
        }
      ],
      next: "meal_choice"
    },

    fire_2: {
      steps: [
        { type: "bg", id: "scene4" },
        { type: "char", id: "yanseli10" },
        { type: "say", text: "Сулунгу резко перехватывает вашу руку." },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Подя — не собака! Кинуть ему кость — значит пожелать себе пустой охоты."
        }
      ],
      next: "meal_choice"
    },

    fire_3: {
      steps: [
        { type: "bg", id: "scene4" },
        { type: "char", id: "yanseli11" },
        {
          type: "say",
          text: "Сулунгу рассказывает легенду о Фадзя-Мама, которая живет в каждой спичке и в каждом очаге."
        },
        { type: "bg", id: "scene11" },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Когда мир был юным, бог Эндури дал людям первую искру — Фадзя-Мама. Она — душа огня, вечно мерзнущая старуха в лохмотьях пламени. Будешь добр — она согреет и защитит. Но никогда не режь пламя ножом: так ты ранишь ее тело. Тогда Фадзя заберет тепло и нашлет на твои ноги холодную болезнь. Человек в тайге жив, пока Хозяйка Огня на него не в обиде."
        }
      ],
      next: "meal_choice"
    },

    meal_choice: {
      steps: [
        { type: "bg", id: "scene12" },
        { type: "char", id: "yanseli13" },
        {
          type: "say",
          text: "Сулунгу подает вам тарелку с Талой — тонко нарезанным ленком с диким луком и Бодой — кашей с икрой."
        },
        {
          type: "choice",
          question: "Что сказать в конце трапезы?",
          options: [
            { text: "«Спасибо, я наелся!»", next: "meal_1", score: 0 },
            { text: "«Я перестал есть, Сулунгу. Спасибо»", next: "meal_2", score: 10 }
          ]
        }
      ]
    },

    meal_1: {
      steps: [
        { type: "char", id: "yanseli14" },
        { type: "say", text: "Сулунгу качает головой." },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Если скажешь, что закончил — удача уйдет. Скажи правильно."
        }
      ],
      next: "mist_intro"
    },

    meal_2: {
      steps: [
        { type: "char", id: "yanseli15" },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Верно говоришь. Подя услышал, что тебе было вкусно, но жадности в тебе нет."
        }
      ],
      next: "mist_intro"
    },

    mist_intro: {
      steps: [
        { type: "bg", id: "scene12" },
        {
          type: "say",
          text: "На лагерь опускается тьма. В тумане над рекой появляется странная белая фигура, похожая на женщину в длинной вуали."
        },
        { type: "bg", id: "scene16" },
        { type: "char", id: "yanseli14" },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Это ганиги — водная женщина. Не слушай, если она назовет твое имя. Если ответишь — река заберет твою ханя, твою тень."
        },
        {
          type: "choice",
          question: "Как отреагировать?",
          options: [
            { text: "Крикнуть и бросить головешку в туман", next: "react_1", score: 5 },
            { text: "Закрыть глаза и прислушаться к огню", next: "react_2", score: 10 }
          ]
        }
      ]
    },

    react_1: {
      steps: [
        { type: "char", id: "yanseli9" },
        { type: "say", text: "Фигура растворяется." },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Ты прогнал ее. Но Подя сердится, когда его искрами кидаются просто так."
        }
      ],
      next: "scene2_intro"
    },

    react_2: {
      steps: [
        { type: "bg", id: "black" },
        { type: "char", id: null },
        {
          type: "say",
          text: "Вы чувствуете тепло костра. Когда вы открываете глаза, туман пуст. «Ты умеешь хранить спокойствие. Это добрый знак»."
        },
        { type: "bg", id: "scene16" },
        { type: "char", id: "yanseli18" }
      ],
      next: "scene2_intro"
    },

    scene2_intro: {
      steps: [
        { type: "bg", id: "s2_intro" },
        { type: "char", id: "s2_yanseli_intro" },
        {
          type: "say",
          text: "Вы смотрите на бурную реку. У берега — лодка-долблёнка оморочка. Вода шумит очень громко."
        },
        {
          type: "say",
          text: "Сулунгу достает какие-то корешки, кашу."
        },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Тэму — Хозяин Воды. Он может дать рыбу, а может перевернуть лодку. Попроси его за нас"
        },
        {
          type: "choice",
          question: "Что вы скажете духу воды?",
          options: [
            { text: "Бросить сугди (подношение) и просить удачи", next: "scene2_water_luck", score: 5 },
            { text: "Бросить сугди и просить знаний", next: "scene2_water_knowledge", score: 10 },
            { text: "Бросить сугди и ничего не просить у реки", next: "scene2_water_silent", score: 0 }
          ]
        }
      ]
    },

    scene2_water_luck: {
      steps: [
        { type: "char", id: "s2_yanseli_neutral" },
        { type: "say", text: "Сулунгу спокоен. Путь будет гладким." }
      ],
      next: "scene2_rapids_intro"
    },

    scene2_water_knowledge: {
      steps: [
        { type: "char", id: "s2_yanseli_kind" },
        { type: "say", text: "Сулунгу кажется довольным. Река кажется более прозрачной, а путь уверенным." }
      ],
      next: "scene2_rapids_intro"
    },

    scene2_water_silent: {
      steps: [
        { type: "char", id: "s2_yanseli_angry" },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "Тэму не любит пустых рук, но еще больше не любит пустых мыслей."
        }
      ],
      next: "scene2_rapids_intro"
    },

    scene2_rapids_intro: {
      steps: [
        { type: "bg", id: "s2_journey" },
        { type: "char", id: null },
        {
          type: "say",
          text: "Вы отправились в путь по реке, но вашу лодку несет на камни. Сулунгу кричит: «Держи шест!»."
        },
        {
          type: "choice",
          question: "Как действовать на пороге?",
          options: [
            { text: "Действовать строго по команде Сулунгу", next: "scene2_rapid_command", score: 5 },
            { text: "Изучить тени камней, как советовал Сулунгу раньше", next: "scene2_rapid_shadow", score: 10 }
          ]
        }
      ]
    },

    scene2_rapid_command: {
      steps: [
        { type: "bg", id: "s2_rapids" },
        { type: "say", text: "Вы проходите порог безопасно, но Сулунгу видит в вас лишь пассажира." }
      ],
      next: "scene2_outro"
    },

    scene2_rapid_shadow: {
      steps: [
        { type: "bg", id: "s2_threshold" },
        {
          type: "say",
          text: "Вы замечаете «ханя» (тень) камня и обходите его самостоятельно. Лодка летит над водой. Сулунгу одобрительно кивает: «Тэму услышал тебя. Твой ритм совпал с его сердцем»."
        }
      ],
      next: "scene2_outro"
    },

    scene2_outro: {
      steps: [
        { type: "bg", id: "s2_shore" },
        { type: "char", id: null },
        {
          type: "say",
          text: "Вы на берегу. Лодка-оморочка наполовину вытащена на гравий. Сулунгу указывает на скалу, омываемую потоком, которая формой напоминает человеческий профиль."
        },
        {
          type: "say",
          speaker: "Сулунгу",
          text: "«Река не прощает тех, кто считает её дорогой. Она — живое существо. Сегодня ты либо гость, либо добыча. Тэму принял тебя сегодня, но помни: завтра вода будет другой»."
        }
      ],
      next: "scene6_finale"
    },

    scene6_finale: {
      steps: [
        { type: "bg", id: "s6_final" },
        { type: "char", id: null },
        {
          type: "say",
          text: "Ваше путешествие сделало вас новым человеком. Познакомившись с богатыми культурами Приморья, вы осознали многообразие мировоззрений. Ваши спутники открыли вам другую сторону той земли, с историей которой неразрывно связана ваша жизнь."
        },
        {
          type: "endcard",
          kicker: "Ваш итог",
          title: "{scoreTitle}",
          body: "Вы набрали {score} из 60 баллов. Насколько вы понимаете дух коренного Приморья: {scoreResult}",
          links: [
            { label: "ВК Молодежь Приморья", href: "https://vk.ru/molprim", buttonAsset: "optimized/ui/endcard-button-nanai.webp" },
            { label: "ВК Сейчас Объясню", href: "https://vk.ru/seichasobyasnu", buttonAsset: "optimized/ui/endcard-button-orochi.webp" },
            { label: "Новый проект Сейчас Объясню", href: "https://vk.com/chebylo", buttonAsset: "optimized/ui/endcard-button-tazy.webp" }
          ]
        }
      ]
    }
  }
};
