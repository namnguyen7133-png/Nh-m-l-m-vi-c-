// ==================== DỮ LIỆU CƠ BẢN ====================
const members = [
    ["NGUYỄN KHẮC NĂNG", "1944-06-04", 0],
    ["TÔ THỊ HÀ", "1948-08-29", 0],
    ["NGUYỄN MINH NAM", "1971-03-03", 0],
    ["THÂN THỊ KIM ANH", "1981-09-23", 0],
    ["NGUYỄN TÔ NGÂN AN", "2014-09-28", 0],
    ["NGUYỄN TÔ MINH CHÂU", "2016-07-25", 0],
    ["NGUYỄN TÔ BÍCH NGỌC", "2020-02-05", 0],
    ["NGUYỄN THỊ MINH HẰNG", "1974-01-07", 0],
    ["NGÔ QUÝ CƯỜNG", "1973-05-23", 0],
    ["NGÔ GIA BÁCH", "2000-10-12", 0],
    ["NGÔ GIALINH", "2005-04-05", 0],
    ["NGUYỄN THỊ MINH PHƯỢNG", "1978-11-06", 0],
    ["HOÀNG ANH DŨNG", "1978-09-21", 0],
    ["HOÀNG HẢI VINH", "2010-06-03", 0],
    ["HOÀNG THIÊN BẠCH ANH", "2015-11-14", 0],
    ["TÔ KIM HUỆ", "1960-08-09", 0],
    ["NGUYỄN TUẤN ANH", "1983-10-23", 0],
    ["NGUYỄN THẾ ANH", "2001-03-24", 0],
    ["NGÔ THỊ MAI", "1948-12-12", 0],
    ["TÔ VIỆT HƯNG", "1996-06-17", 0],
    ["TÔ THỊ HỒNG", "1964-10-10", 0],
    ["VŨ VĂN HIỆP", "1974-04-24", 0],
    ["NGUYỄN THỊ CHI", "1946-02-08", 0],
    ["NGUYỄN TẤN BẮC", "1957-11-30", 0],
    ["NGUYỄN THỊ TÂM", "1954-08-08", 0],
    ["THÂN VĂN GIỮ", "1955-04-18", 0],
    ["NGUYỄN THỊ BÌNH", "1958-05-21", 0],
    ["THÂN THỊ BÍCH NGUYỆT", "1980-05-21", 0],
    ["THÂN VĂN TUẤN", "1983-05-21", 0],
    ["THÂN YẾN NHI", "2010-03-26", 0],
    ["LÊ THỊ PHƯƠNG", "1990-06-26", 0],
    ["NGUYỄN HOÀI NAM", "2004-06-02", 0]
];

const cans = ["Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ", "Canh", "Tân", "Nhâm", "Quý"];
const chis = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];
const gioChi = ["Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi", "Thân", "Dậu", "Tuất", "Hợi"];

const elementPoints = { "Hoa": 100, "Tho": 80, "Kim": 60, "Thuy": 40, "Moc": 20 };
const elementNames = { "Hoa": "Hỏa", "Tho": "Thổ", "Kim": "Kim", "Thuy": "Thủy", "Moc": "Mộc" };

const sinhMap = { "Moc": "Hoa", "Hoa": "Tho", "Tho": "Kim", "Kim": "Thuy", "Thuy": "Moc" };
const khacMap = { "Kim": "Moc", "Moc": "Tho", "Tho": "Thuy", "Thuy": "Hoa", "Hoa": "Kim" };

// ==================== HÀM LƯU/LẤY DỮ LIỆU ====================
function saveToLocalStorage() {
    const dataToSave = {
        members: members,
        lastUpdate: new Date().toISOString()
    };
    localStorage.setItem('nguTruData', JSON.stringify(dataToSave));
}

function loadSavedData() {
    const saved = localStorage.getItem('nguTruData');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            if (data.members && Array.isArray(data.members)) {
                // Cập nhật dữ liệu từ localStorage
                data.members.forEach((savedMember, index) => {
                    if (index < members.length) {
                        if (savedMember[2] !== undefined) {
                            members[index][2] = savedMember[2];
                        }
                    }
                });
                console.log('Đã tải dữ liệu từ localStorage');
            }
        } catch (e) {
            console.error('Lỗi khi tải dữ liệu:', e);
        }
    }
}

// ==================== HÀM TÍNH TOÁN 7 TRỤ ====================
function convertHourToGioChi(hour) {
    if (hour === undefined || hour === null || hour === "" || hour === 0) return 0;
    let h = parseInt(hour);
    if (isNaN(h)) return 0;
    
    if (h >= 23 || h < 1) return 0;
    if (h >= 1 && h < 3) return 1;
    if (h >= 3 && h < 5) return 2;
    if (h >= 5 && h < 7) return 3;
    if (h >= 7 && h < 9) return 4;
    if (h >= 9 && h < 11) return 5;
    if (h >= 11 && h < 13) return 6;
    if (h >= 13 && h < 15) return 7;
    if (h >= 15 && h < 17) return 8;
    if (h >= 17 && h < 19) return 9;
    if (h >= 19 && h < 21) return 10;
    if (h >= 21 && h < 23) return 11;
    
    return 0;
}

function calculate7TruDetailed(birthDate, birthHour) {
    const d = new Date(birthDate);
    const Y = d.getFullYear();
    const M = d.getMonth() + 1;
    
    // 1. Thế Kỷ
    const century = Math.floor(Y / 100) + 1;
    const cTheKy = (century - 1) % 10;
    const hTheKy = (century - 1) % 12;
    
    // 2. Năm
    const cNam = (Y - 4) % 10;
    const hNam = (Y - 4) % 12;
    
    // 3. Quý
    const quarter = Math.floor((M - 1) / 3) + 1;
    const cQuy = (quarter - 1) % 10;
    const hQuy = (quarter - 1) % 12;
    
    // 4. Tháng
    const cThang = (Y * 12 + M + 3) % 10;
    const hThang = (M + 1) % 12;
    
    // 5. Tuần
    const JD = Math.floor((d.getTime() / 86400000) + 2440587.5);
    const cTuan = Math.floor(JD / 7) % 10;
    const hTuan = Math.floor(JD / 7) % 12;
    
    // 6. Ngày
    const cNgay = (JD + 9) % 10;
    const hNgay = (JD + 1) % 12;
    
    // 7. Giờ
    const hGio = convertHourToGioChi(birthHour);
    const cGio = (cNgay * 2 + hGio) % 10;
    
    // Tạo 7 trụ
    const trus = [
        { 
            can: cans[cTheKy], chi: chis[hTheKy], type: "Thế Kỷ",
            element: getElementFromCanChi(cans[cTheKy], chis[hTheKy]),
            elementKey: getElementKey(getElementFromCanChi(cans[cTheKy], chis[hTheKy])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cTheKy], chis[hTheKy]))] || 0
        },
        { 
            can: cans[cNam], chi: chis[hNam], type: "Năm",
            element: getElementFromCanChi(cans[cNam], chis[hNam]),
            elementKey: getElementKey(getElementFromCanChi(cans[cNam], chis[hNam])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cNam], chis[hNam]))] || 0
        },
        { 
            can: cans[cQuy], chi: chis[hQuy], type: "Quý",
            element: getElementFromCanChi(cans[cQuy], chis[hQuy]),
            elementKey: getElementKey(getElementFromCanChi(cans[cQuy], chis[hQuy])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cQuy], chis[hQuy]))] || 0
        },
        { 
            can: cans[cThang], chi: chis[hThang], type: "Tháng",
            element: getElementFromCanChi(cans[cThang], chis[hThang]),
            elementKey: getElementKey(getElementFromCanChi(cans[cThang], chis[hThang])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cThang], chis[hThang]))] || 0
        },
        { 
            can: cans[cTuan], chi: chis[hTuan], type: "Tuần",
            element: getElementFromCanChi(cans[cTuan], chis[hTuan]),
            elementKey: getElementKey(getElementFromCanChi(cans[cTuan], chis[hTuan])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cTuan], chis[hTuan]))] || 0
        },
        { 
            can: cans[cNgay], chi: chis[hNgay], type: "Ngày",
            element: getElementFromCanChi(cans[cNgay], chis[hNgay]),
            elementKey: getElementKey(getElementFromCanChi(cans[cNgay], chis[hNgay])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cNgay], chis[hNgay]))] || 0
        },
        { 
            can: cans[cGio], chi: chis[hGio], type: "Giờ",
            element: getElementFromCanChi(cans[cGio], chis[hGio]),
            elementKey: getElementKey(getElementFromCanChi(cans[cGio], chis[hGio])),
            points: elementPoints[getElementKey(getElementFromCanChi(cans[cGio], chis[hGio]))] || 0
        }
    ];
    
    // Tính tổng điểm
    let totalScore = 0;
    let stats = { Hoa: 0, Tho: 0, Kim: 0, Thuy: 0, Moc: 0 };
    
    trus.forEach(tru => {
        totalScore += tru.points;
        stats[tru.elementKey] += tru.points;
    });
    
    // Chuẩn hóa phần trăm
    Object.keys(stats).forEach(key => {
        stats[key] = ((stats[key] / totalScore) * 100).toFixed(1);
    });
    
    return {
        trus: trus,
        stats: stats,
        totalScore: totalScore,
        canNam: cans[cNam],
        chiNam: chis[hNam],
        canGio: cans[cGio],
        chiGio: chis[hGio],
        elementNam: getElementFromCanChi(cans[cNam], chis[hNam]),
        elementNamKey: getElementKey(getElementFromCanChi(cans[cNam], chis[hNam])),
        elementGio: getElementFromCanChi(cans[cGio], chis[hGio]),
        elementGioKey: getElementKey(getElementFromCanChi(cans[cGio], chis[hGio])),
        birthHour: birthHour,
        gioChi: gioChi[hGio],
        birthDate: birthDate
    };
}

function getElementFromCanChi(can, chi) {
    const canToElement = {
        "Giáp": "Mộc", "Ất": "Mộc",
        "Bính": "Hỏa", "Đinh": "Hỏa",
        "Mậu": "Thổ", "Kỷ": "Thổ",
        "Canh": "Kim", "Tân": "Kim",
        "Nhâm": "Thủy", "Quý": "Thủy"
    };
    
    const chiToElement = {
        "Tý": "Thủy", "Sửu": "Thổ",
        "Dần": "Mộc", "Mão": "Mộc",
        "Thìn": "Thổ", "Tỵ": "Hỏa",
        "Ngọ": "Hỏa", "Mùi": "Thổ",
        "Thân": "Kim", "Dậu": "Kim",
        "Tuất": "Thổ", "Hợi": "Thủy"
    };
    
    const elementCan = canToElement[can];
    const elementChi = chiToElement[chi];
    
    if (elementCan === elementChi) {
        return elementCan + " (Cường)";
    }
    
    return elementCan;
}

function getElementKey(elementName) {
    if (elementName.includes("Hỏa")) return "Hoa";
    if (elementName.includes("Thổ")) return "Tho";
    if (elementName.includes("Kim")) return "Kim";
    if (elementName.includes("Thủy")) return "Thuy";
    if (elementName.includes("Mộc")) return "Moc";
    return "Moc";
}

// ==================== HÀM TIỆN ÍCH ====================
function getShortName(fullName) {
    const parts = fullName.split(' ');
    if (parts.length <= 2) return fullName;
    return parts[parts.length - 2] + " " + parts[parts.length - 1];
}

function getScoreColor(score) {
    if (score >= 550) return "#00ff00";
    if (score >= 450) return "#ffff00";
    return "#ffa500";
}