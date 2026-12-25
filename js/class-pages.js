const classPages = {
  nursery:{name:"Nursery",stage:"Foundation",intro:"A gentle, joyful introduction to school life through play, stories and guided discovery.",objectives:["Feel comfortable in a school routine","Recognise colours, shapes and familiar objects","Build listening and speaking confidence","Develop early number and fine-motor readiness"],subjects:["Pre-reading","Pre-writing","Basic Numbers","Colours & Shapes","Rhymes & Stories","Creative Activities"],topics:[["Language","Picture talk, greetings and simple rhymes"],["Numbers","Counting objects and comparing sizes"],["Creative","Drawing, finger painting and colouring"],["Discovery","Shapes, colours and familiar surroundings"]],activities:["Story circle","Colour and shape matching","Movement games","Drawing and block play"],practice:["Talk about pictures","Trace large lines and patterns","Count everyday objects","Share a short rhyming sentence"],math:["Count 1–10 using familiar objects","Compare big and small","Recognise basic shapes"],study:["Keep routines calm and predictable","Encourage questions without pressure","Use short, playful learning sessions"],parent:["Read with your child daily","Ask about favourite activities","Contact the school for approved routines"],teaching:"Activity-based"},
  lkg:{name:"LKG",stage:"Foundation",intro:"A structured foundation for alphabet recognition, numbers and writing readiness.",objectives:["Recognise letters and beginning sounds","Build counting and pattern skills","Improve Hindi letter awareness","Develop pencil control"],subjects:["English Readiness","Hindi Readiness","Numbers","Patterns","EVS Awareness","Creative Activities"],topics:[["English","Letter recognition, phonics and tracing"],["Hindi","Hindi letter familiarity and oral practice"],["Mathematics","Counting, sequencing and simple patterns"],["Environment","Family, school and community awareness"]],activities:["Letter tracing","Phonics sound games","Counting and sorting","Rhythm and movement"],practice:["Trace letters independently","Match letters to pictures","Continue simple patterns","Speak 3–4 sentence stories"],math:["Count and write 1–20","Compare more and less","Complete basic shape patterns"],study:["Short daily practice is better than long sessions","Use pictures and objects for concepts","Praise effort and consistency"],parent:["Check pencil grip and comfort","Practise oral communication","Do not compare progress with other children"],teaching:"Activity-based"},
  ukg:{name:"UKG",stage:"Foundation",intro:"Primary-school readiness through simple reading, writing, numeracy and guided learning.",objectives:["Build reading readiness","Write simple words and sentences","Understand basic mathematics","Follow a classroom routine"],subjects:["English","Hindi","Mathematics","Environmental Awareness","General Awareness","Art"],topics:[["English","Simple words, picture reading and basic sentences"],["Hindi","Simple letters and words"],["Mathematics","Number operations and measurement ideas"],["Environment","Plants, animals and neighbourhood"]],activities:["Reading picture cards","Sentence building","Number games","Group discussion and craft"],practice:["Read a short paragraph aloud","Copy simple sentences","Solve 10 basic number questions","Describe a picture"],math:["Addition and subtraction within 20","Read clock ideas","Compare lengths and weights"],study:["Practise one small goal at a time","Use weekly revision","Read for 10–15 minutes regularly"],parent:["Review a short reading passage","Ask about the school day","Encourage neat and confident writing"],teaching:"Activity-based"},
  "class-1":{name:"Class 1",stage:"Primary",intro:"Confident first steps in reading, writing, number work and environmental learning.",objectives:["Build letter and word fluency","Write short meaningful sentences","Use basic number operations","Observe the immediate environment"],subjects:["English","Hindi","Mathematics","EVS","Art","General Awareness"],topics:[["English","Alphabet fluency, common words and short sentences"],["Hindi","Varana knowledge, matra and simple reading"],["Mathematics","Numbers, addition and subtraction"],["EVS","Family, plants, animals and food"]],activities:["Reading aloud","Picture description","Number games","Small nature observation"],practice:["Read 5–10 minutes","Write 3 short sentences","Solve 10 number sums","Draw one observation"],math:["Addition and subtraction","Number comparison","Shapes and patterns"],study:["Read and explain, do not only memorise","Revise writing every week","Ask one question about each topic"],parent:["Review reading fluency","Use everyday objects for maths","Keep homework sessions short"],teaching:"Traditional whiteboard"},
  "class-2":{name:"Class 2",stage:"Primary",intro:"A class for strengthening literacy, calculation, observation and independent practice.",objectives:["Improve reading comprehension","Write structured sentences","Solve familiar word problems","Understand plants, animals and communities"],subjects:["English","Hindi","Mathematics","EVS","Computer Awareness","Art"],topics:[["English","Comprehension, vocabulary and simple composition"],["Hindi","Sentence formation and reading"],["Mathematics","Place value, addition, subtraction and measurement"],["EVS","Food, shelter, seasons and community"]],activities:["Story comprehension","Picture writing","Measurement games","Community map activity"],practice:["Read and answer 5 questions","Write a short paragraph","Solve word problems","Observe a local change"],math:["Place value","Time and money","Measurement and word problems"],study:["Explain answers in your own words","Revise difficult spelling and sums","Use a short weekly study plan"],parent:["Discuss a daily reading story","Check concept completion, not only quantity","Encourage neat written work"],teaching:"Traditional whiteboard"},
  "class-3":{name:"Class 3",stage:"Primary",intro:"Developing independent learning, subject vocabulary and practical problem solving.",objectives:["Write clear short answers","Use multiplication and division","Understand environment relationships","Present simple observations"],subjects:["English","Hindi","Mathematics","EVS","Computer Awareness","Art"],topics:[["English","Grammar basics, comprehension and composition"],["Hindi","Reading, grammar and writing"],["Mathematics","Multiplication, division and fractions introduction"],["EVS","Water, soil, plants and community"],["Computer","Basic computer awareness"]],activities:["Comprehension reading","Map and chart making","Measurement activity","Class presentation"],practice:["Write 8–10 line answers","Practice multiplication facts","Complete word problems","Draw a labelled chart"],math:["Tables and division","Fractions introduction","Measurement and simple data"],study:["Practice tables repeatedly","Read questions carefully","Revise charts and definitions"],parent:["Ask the child to explain the lesson","Review a short reading passage","Support daily practice"],teaching:"Traditional whiteboard"},
  "class-4":{name:"Class 4",stage:"Primary",intro:"Expanding concept clarity, written expression and project learning.",objectives:["Organise long answers","Apply mathematical concepts","Understand science and social foundations","Complete small research projects"],subjects:["English","Hindi","Mathematics","EVS / Science Foundation","Computer Awareness","Art & GK"],topics:[["English","Essay structure, grammar and comprehension"],["Hindi","Reading and structured writing"],["Mathematics","Factors, fractions and large numbers"],["EVS","Energy, environment and local systems"]],activities:["Chart projects","Science observation","Long-answer writing","Map identification"],practice:["Write 10–12 line answers","Solve fraction problems","Prepare one project with sources","Read and summarise"],math:["Factors and fractions","Decimals introduction","Geometry and measurement"],study:["Use headings for written answers","Revise one chapter on a fixed day","Practise calculations without shortcuts"],parent:["Review project work","Check understanding through questions","Provide a quiet revision space"],teaching:"Traditional whiteboard"},
  "class-5":{name:"Class 5",stage:"Primary",intro:"Preparing primary learners for independent middle-school study.",objectives:["Strengthen core subject foundations","Improve revision habits","Complete multi-step problems","Present organised project work"],subjects:["English","Hindi","Mathematics","Science Foundation","Social Awareness","Computer"],topics:[["English","Advanced comprehension, grammar and formats"],["Hindi","Writing formats and reading"],["Mathematics","Decimals, percentage ideas and geometry"],["Science","Matter, living systems and energy"],["Social Studies","Local history and geography"]],activities:["Model and chart work","Science observation","Map work","Timed written practice"],practice:["Complete one revision sheet","Solve multi-step sums","Write a structured answer","Prepare a short presentation"],math:["Decimals and percentages","Geometry basics","Data and word problems"],study:["Create a weekly revision table","Check each step in calculations","Use concise self-made notes"],parent:["Help organise homework schedule","Ask for chapter summaries","Review progress regularly"],teaching:"Traditional whiteboard"},
  "class-6":{name:"Class 6",stage:"Middle",intro:"Visual, subject-wise learning with digital smart boards and notebook practice.",objectives:["Understand middle-school subject depth","Use visual resources effectively","Improve class and notebook organisation","Complete projects and revision"],subjects:["English","Hindi","Mathematics","Science","Social Science","Computer"],topics:[["English","Grammar, literature and composition"],["Mathematics","Integers, algebra foundations and geometry"],["Science","Matter, plants, animals and motion"],["Social Science","History, geography and civics"]],activities:["Smart-board visual lessons","Map and timeline work","Science demonstration","Notebook practice"],practice:["Write key concept summaries","Solve chapter exercises","Label a diagram","Prepare 10 revision questions"],math:["Integers","Fractions and decimals","Basic algebra and geometry"],study:["Connect definitions with examples","Practise diagrams separately","Revise with weekly recall"],parent:["Check whether concepts are understood","Monitor notebook completion","Support regular revision"],teaching:"Digital smart board and notebook"},
  "class-7":{name:"Class 7",stage:"Middle",intro:"Applying subject concepts through examples, experiments and workbook practice.",objectives:["Connect concepts with daily life","Improve reasoning in every subject","Present organised practical work","Build revision independence"],subjects:["English","Hindi","Mathematics","Science","Social Science","Computer"],topics:[["English","Literature analysis and formal writing"],["Mathematics","Algebra, equations and geometry"],["Science","Heat, motion, respiration and ecology"],["Social Science","Civics, geography and history"]],activities:["Concept demonstrations","Data interpretation","Map work","Chapter projects"],practice:["Explain concepts in steps","Solve mixed exercises","Prepare a lab or project report","Answer source-based questions"],math:["Linear equations","Ratio and proportion","Data and geometry"],study:["Make chapter-wise formula lists","Study examples before exercises","Review one weak topic weekly"],parent:["Ask for a concept explanation","Review exercise completion","Encourage application questions"],teaching:"Digital smart board and notebook"},
  "class-8":{name:"Class 8",stage:"Middle",intro:"Advanced middle-school learning with examination preparation and practical reasoning.",objectives:["Master core middle-school concepts","Improve written and numerical accuracy","Prepare for higher secondary study","Complete independent revision"],subjects:["English","Hindi","Mathematics","Science","Social Science","Computer"],topics:[["English","Literature, grammar and structured composition"],["Mathematics","Algebra, mensuration and equations"],["Science","Force, chemical concepts and living systems"],["Social Science","History, geography and government"]],activities:["Timed chapter practice","Practical observations","Map and timeline projects","Revision tests"],practice:["Write structured long answers","Solve mixed problem sets","Review diagrams","Complete past-style questions"],math:["Factorisation","Mensuration","Linear equations and data"],study:["Create a two-week revision cycle","Solve questions under a timer","Focus on weak chapters"],parent:["Track revision consistency","Discuss progress, not marks only","Support rest and study balance"],teaching:"Digital smart board and notebook"},
  "class-9":{name:"Class 9",stage:"Secondary",intro:"Secondary foundations combining regular subjects, smart-board learning and supervised AI future skills.",objectives:["Strengthen secondary subject concepts","Develop written and numerical accuracy","Practise disciplined revision","Learn responsible AI fundamentals"],subjects:["English","Hindi","Mathematics","Science","Social Science","Computer / AI Skills"],topics:[["English","Literature, language and long-answer writing"],["Mathematics","Number systems, algebra and geometry"],["Science","Matter, motion, biology and practical skills"],["Social Science","History, geography, civics and economics"],["AI","Four Saturday sessions: AI fundamentals and responsible use"]],activities:["Subject-wise written practice","Science practical concepts","Revision worksheets","Saturday AI projects"],practice:["Complete chapter exercises","Draw labelled diagrams","Solve mixed mathematics questions","Prepare one responsible AI project"],math:["Polynomials","Coordinate geometry","Triangles and statistics"],study:["Use a chapter checklist","Solve complete practice sets","Review errors before repeating work"],parent:["Monitor regular academic work","Discuss AI safety expectations","Check approved examination schedules"],teaching:"Digital smart board and notebook"},
  "class-10":{name:"Class 10",stage:"Secondary",intro:"Focused secondary completion with regular academics, revision and responsible AI learning.",objectives:["Complete the secondary syllabus","Improve examination answer structure","Build timed practice habits","Use AI tools responsibly"],subjects:["English","Hindi","Mathematics","Science","Social Science","Computer / AI Skills"],topics:[["English","Literature, grammar and answer presentation"],["Mathematics","Algebra, trigonometry and geometry"],["Science","Physics, chemistry and biology concepts"],["Social Science","History, geography, economics and civics"],["AI","Saturday fifth-period projects and digital safety"]],activities:["Revision tests","Written practice","Science concept review","AI practical projects"],practice:["Complete timed answer sets","Practise diagrams and formulas","Analyse previous errors","Revise each weak chapter"],math:["Quadratic equations","Trigonometry","Circles and statistics"],study:["Follow the approved academic calendar","Use timed revision blocks","Review mistakes in a dedicated error log"],parent:["Support a balanced revision routine","Avoid unverified examination claims","Review official notices"],teaching:"Digital smart board and notebook"}
};

const practiceBySlug = {
  nursery:{
    questions:[
      ["MCQ","How many red dots are shown: ●●●","A. 2  B. 3  C. 4","B"],
      ["Fill in the Blank","Complete: Red, Blue, __","Green","Green"],
      ["True / False","A circle has three straight sides.","False","False"],
      ["Short Answer","Name one colour you see in a rainbow.","Example: Red","Red"]
    ],
    revision:["Use the words colour, shape, number and rhyme.","Practice one activity for 10 minutes.","Repeat familiar stories and songs."]
  },
  lkg:{
    questions:[
      ["MCQ","Which letter comes after B?","A. C  B. D  C. A","A"],
      ["Fill in the Blank","A ___ is used to write.","pencil","pencil"],
      ["True / False","The number 5 comes after 4.","True","True"],
      ["Short Answer","Write the first and last letter of the word CAT.","C and T","C and T"]
    ],
    revision:["Recite A–Z and 1–20 aloud.","Match letters to pictures.","Continue a simple pattern."]
  },
  ukg:{
    questions:[
      ["MCQ","What is 10 + 5?","A. 12  B. 15  C. 20","B"],
      ["Fill in the Blank","We get water by opening a ___.","tap","tap"],
      ["True / False","A square has four equal sides.","True","True"],
      ["Short Answer","Write a four-letter word for a part of a plant.","Leaf","Leaf"]
    ],
    revision:["Read a short paragraph daily.","Write 5 simple words.","Solve 10 basic number sums.","Name 3 plants or 3 animals."]
  },
  "class-1":{
    questions:[
      ["MCQ","What is 12 + 7?","A. 18  B. 19  C. 20","B"],
      ["Fill in the Blank","The sun gives us ___.","light","light"],
      ["True / False","A triangle has four sides.","False","False"],
      ["Short Answer","Write 3 words beginning with 'B'.","Example: Ball, Book, Boy","Ball, Book, Boy"]
    ],
    revision:["Read a short lesson aloud.","Write 5 spelling words.","Practise 10 addition and subtraction sums.","Revise family and environment topics."]
  },
  "class-2":{
    questions:[
      ["MCQ","What is 346 + 102?","A. 448  B. 438  C. 458","A"],
      ["Fill in the Blank","Plants need sunlight and ___ to grow.","water","water"],
      ["True / False","A week has 7 days.","True","True"],
      ["Short Answer","Write a sentence about your school.","Example answer: My school is a place to learn.","My school is a place to learn."]
    ],
    revision:["Revise place value and measurement.","Read and answer one comprehension passage.","Review time and money examples.","Write a 4-line paragraph."]
  },
  "class-3":{
    questions:[
      ["MCQ","Which number is 6 × 8?","A. 42  B. 48  C. 54","B"],
      ["Fill in the Blank","The soil is useful for growing ___.","plants","plants"],
      ["True / False","Division is repeated subtraction.","True","True"],
      ["Short Answer","Name two sources of water.","River and well","River and well"]
    ],
    revision:["Practise tables from 2 to 10.","Solve 5 word problems.","Revise grammar basics.","Label a simple water or food chart."]
  },
  "class-4":{
    questions:[
      ["MCQ","Which fraction is equal to 1/2?","A. 2/4  B. 2/3  C. 3/5","A"],
      ["Fill in the Blank","The process of making food by plants is called ___.","photosynthesis","photosynthesis"],
      ["True / False","A factor divides a number exactly.","True","True"],
      ["Short Answer","Write one advantage of trees.","Example: Trees give oxygen.","Trees give oxygen."]
    ],
    revision:["Revise factors and fractions.","Write one descriptive paragraph.","Label a simple plant or energy diagram.","Check multiplication and division steps."]
  },
  "class-5":{
    questions:[
      ["MCQ","What is 0.5 written as a fraction?","A. 1/2  B. 1/5  C. 5/10 only","A"],
      ["Fill in the Blank","Air and water are natural ___.","resources","resources"],
      ["True / False","A rectangle has all four sides equal.","False","False"],
      ["Short Answer","Name two states of matter.","Solid and liquid","Solid and liquid"]
    ],
    revision:["Solve 5 decimal questions.","Revise geometry definitions.","Write a 8-line science answer.","Prepare a local map or chart."]
  },
  "class-6":{
    questions:[
      ["MCQ","Which integer is greater: -4 or -2?","A. -4  B. -2  C. Both equal","B"],
      ["Fill in the Blank","The process of water vapour changing into liquid is ___.","condensation","condensation"],
      ["True / False","A timeline shows events in chronological order.","True","True"],
      ["Short Answer","Write one reason for using a notebook in class.","Example: To record and revise concepts.","To record and revise concepts."]
    ],
    revision:["Revise integers using a number line.","Label a science diagram.","Prepare 10 social science facts.","Check grammar and composition."]
  },
  "class-7":{
    questions:[
      ["MCQ","If x + 5 = 12, find x.","A. 5  B. 7  C. 17","B"],
      ["Fill in the Blank","The green pigment in leaves is ___.","chlorophyll","chlorophyll"],
      ["True / False","Ratio compares two quantities.","True","True"],
      ["Short Answer","Name one fundamental right of citizens.","Example: Right to equality.","Right to equality."]
    ],
    revision:["Solve 5 linear equations.","Revise ratio and proportion.","Write a science explanation with steps.","Prepare a short civics or geography summary."]
  },
  "class-8":{
    questions:[
      ["MCQ","What is 25 × 25?","A. 625  B. 525  C. 725","A"],
      ["Fill in the Blank","A push or pull is a ___.","force","force"],
      ["True / False","Every parallelogram is a rectangle.","False","False"],
      ["Short Answer","Name one organ that pumps blood.","Heart","Heart"]
    ],
    revision:["Practise factorisation and equations.","Revise force and pressure concepts.","Prepare a map or timeline.","Write timed long answers."]
  },
  "class-9":{
    questions:[
      ["MCQ","Which is a polynomial of degree 2?","A. 3x + 1  B. x² + 2x  C. 1/x","B"],
      ["Fill in the Blank","Matter is made of small ___.","particles","particles"],
      ["True / False","AI should be used without fact checking.","False","False"],
      ["Short Answer","Write one responsible prompt-writing rule.","Example: Ask clearly and check the output.","Ask clearly and check the output."]
    ],
    revision:["Review polynomials and coordinate geometry.","Prepare diagrams for science topics.","Use answer-checking for AI output.","Practise one social science source-based answer."]
  },
  "class-10":{
    questions:[
      ["MCQ","Which value is sin 90°?","A. 0  B. 1  C. 1/2","B"],
      ["Fill in the Blank","Roots absorb water and ___ from soil.","minerals","minerals"],
      ["True / False","AI output should always be verified.","True","True"],
      ["Short Answer","Write two steps for a strong final answer.","Example: Understand keywords and structure the answer.","Understand keywords and structure the answer."]
    ],
    revision:["Solve one timed mathematics set.","Review trigonometry formulas.","Revise weak physics or chemistry topics.","Practise answer presentation and check factual claims."]
  }
};
const slug = document.body.dataset.class;
const data = classPages[slug];
if (data) {
  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };
  const setHtml = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.innerHTML = value;
  };
  setText("className", data.name);
  setText("classIntro", data.intro);
  setHtml("classObjectives", data.objectives.map(x => `<li>${x}</li>`).join(""));
  setHtml("classSubjects", data.subjects.map(x => `<span class="subject-chip">${x}</span>`).join(""));
  setHtml("classTopics", data.topics.map(([title, text]) => `<article class="topic-card"><h3>${title}</h3><p>${text}</p></article>`).join(""));
  setHtml("classActivities", data.activities.map(x => `<li>${x}</li>`).join(""));
  setHtml("classPractice", data.practice.map(x => `<li>${x}</li>`).join(""));
  setText("classMath", data.math.join(" • "));
  setHtml("classStudy", data.study.map(x => `<li>${x}</li>`).join(""));
  setHtml("classParent", data.parent.map(x => `<li>${x}</li>`).join(""));
  setText("classTeaching", data.teaching);
  setText("classStage", data.stage);
}

const practice = practiceBySlug[slug];
if (practice) {
  const classMain = document.querySelector(".class-main");
  if (classMain) {
    const chapterPanel = document.createElement("article");
    chapterPanel.className = "class-panel";
    chapterPanel.innerHTML = `
      <span class="content-tag">General Learning Guide</span>
      <h2 style="margin-top:12px">Chapter-wise Learning Overview</h2>
      <div class="chapter-overview">
        ${data.topics.map(([title, text], index) => `
          <article>
            <strong>${String(index + 1).padStart(2, "0")}</strong>
            <div><h3>${title}</h3><p>${text}. Review concepts, examples and practice exercises.</p></div>
          </article>
        `).join("")}
      </div>
      <p class="sample-content-note">This is a general learning guide, not an official or board-approved syllabus.</p>`;

    const practicePanel = document.createElement("article");
    practicePanel.className = "class-panel";
    practicePanel.innerHTML = `
      <span class="content-tag">Practice Exercise</span>
      <h2 style="margin-top:12px">Practice Questions</h2>
      <div class="practice-list">
        ${practice.questions.map(([type, question, options, _answer], index) => `
          <article class="practice-item">
            <span>${type}</span>
            <strong>${index + 1}. ${question}</strong>
            ${options ? `<p>${options}</p>` : ""}
          </article>
        `).join("")}
      </div>
      <details class="answer-key">
        <summary>View Answer Key</summary>
        <ol>
          ${practice.questions.map(([, , , answer]) => `<li>${answer}</li>`).join("")}
        </ol>
      </details>`;

    const revisionPanel = document.createElement("article");
    revisionPanel.className = "class-panel";
    revisionPanel.innerHTML = `
      <span class="content-tag">Revision and Homework</span>
      <h2 style="margin-top:12px">Revision Notes and Homework Guidance</h2>
      <ul class="check-list">${practice.revision.map(item => `<li>${item}</li>`).join("")}</ul>
      <p class="sample-content-note">Homework amounts, due dates and examination schedules must be confirmed by the school.</p>`;

    classMain.append(chapterPanel, practicePanel, revisionPanel);
  }
}
