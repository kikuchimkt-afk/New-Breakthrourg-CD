const fs = require('fs');
const path = require('path');

function pad(n) { return String(n).padStart(2, '0'); }

const data = {
  grade1: { title: "1年", coverImg: "1年表紙.jpg", cd1: [], cd2: [] },
  grade2: { title: "2年", coverImg: "2年表紙.jpg", cd1: [], cd2: [] },
  grade3: { title: "3年", coverImg: "3年表紙.jpg", cd1: [], cd2: [] }
};

function getFile(gradeStr, cdNum, trackIdx) {
  return `New Breakthrough CD/${gradeStr}-${cdNum}/${pad(trackIdx)} トラック ${trackIdx}.mp3`;
}

function generateStandardCD1(gradeNum, gradeStr) {
  const cd1 = [];
  let track = 1;
  const t = () => getFile(gradeStr, 1, track++);
  
  cd1.push({ file: t(), label: `中学英語強化コース New Breakthrough ${gradeNum == 1 ? '①' : gradeNum == 2 ? '②' : '③'}` });
  
  for(let i=1; i<=3; i++) {
    for(let s=1; s<=5; s++) {
      cd1.push({ file: t(), label: `Unit ${i} Section ${s}` });
      cd1.push({ file: t(), label: `[1]` });
      cd1.push({ file: t(), label: `[2]` });
    }
    cd1.push({ file: t(), label: `Unit ${i} Review` });
    cd1.push({ file: t(), label: `[1]` });
    cd1.push({ file: t(), label: `[2]` });
    if(i === 2 || i === 3) {
      cd1.push({ file: t(), label: `Comprehensive Review ${i-1}` });
      cd1.push({ file: t(), label: `[1]` });
      cd1.push({ file: t(), label: `[2]` });
    }
  }
  return cd1;
}

function generateStandardCD2(gradeStr) {
  const cd2 = [];
  let track = 1;
  const t = () => getFile(gradeStr, 2, track++);
  
  for(let i=4; i<=6; i++) {
    for(let s=1; s<=5; s++) {
      cd2.push({ file: t(), label: `Unit ${i} Section ${s}` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    }
    cd2.push({ file: t(), label: `Unit ${i} Review` });
    cd2.push({ file: t(), label: `[1]` });
    cd2.push({ file: t(), label: `[2]` });
    
    // Comprehensive Review
    if(i === 4) {
      cd2.push({ file: t(), label: `Comprehensive Review 3` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    } else if(i === 5) {
      cd2.push({ file: t(), label: `Comprehensive Review 4` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    } else if(i === 6) {
      cd2.push({ file: t(), label: `Comprehensive Review 5` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
      cd2.push({ file: t(), label: `Comprehensive Review 6` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    }
  }
  return cd2;
}

function generateGrade3CD2(gradeStr) {
  const cd2 = [];
  let track = 1;
  const t = () => getFile(gradeStr, 2, track++);
  
  for(let i=4; i<=5; i++) {
    for(let s=1; s<=5; s++) {
      cd2.push({ file: t(), label: `Unit ${i} Section ${s}` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    }
    cd2.push({ file: t(), label: `Unit ${i} Review` });
    cd2.push({ file: t(), label: `[1]` });
    cd2.push({ file: t(), label: `[2]` });
    
    if(i === 4) {
      cd2.push({ file: t(), label: `Comprehensive Review 3` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    } else if (i === 5) {
      cd2.push({ file: t(), label: `Comprehensive Review 4` });
      cd2.push({ file: t(), label: `[1]` });
      cd2.push({ file: t(), label: `[2]` });
    }
  }
  
  // Grade 3 specific comprehensive reviews 5, 6, 7
  cd2.push({ file: t(), label: `Comprehensive Review 5` });
  cd2.push({ file: t(), label: `[1]` });
  cd2.push({ file: t(), label: `[2]` });
  cd2.push({ file: t(), label: `Comprehensive Review 6` });
  cd2.push({ file: t(), label: `[1]` });
  cd2.push({ file: t(), label: `[2]` });
  cd2.push({ file: t(), label: `Comprehensive Review 7` });
  cd2.push({ file: t(), label: `[1]` });
  cd2.push({ file: t(), label: `[2]` });
  
  return cd2;
}

data.grade1.cd1 = generateStandardCD1(1, "1年");
data.grade1.cd2 = generateStandardCD2("1年");
data.grade2.cd1 = generateStandardCD1(2, "2年");
data.grade2.cd2 = generateStandardCD2("2年");
data.grade3.cd1 = generateStandardCD1(3, "3年");
data.grade3.cd2 = generateGrade3CD2("3年");

const jscode = 'const cdData = ' + JSON.stringify(data, null, 2) + ';\n';
fs.writeFileSync(path.join(__dirname, 'data.js'), jscode);
console.log('data.js generated successfully.');
