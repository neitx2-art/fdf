// script.js

// Dữ liệu câu đố
const quizData = [
    {
        // CÂU HỎI CỦA BẠN
        question: "Khoảnh khắc từ năm cũ chuyển tiếp sang năm mới được gọi là gì?",
        options: ["Đón Xuân", "Giao thừa", "Xuất hành", "Tất niên"], 
        answer: "Giao thừa"
    },
    {
        question: "Cây gì tượng trưng cho mùa xuân ở miền Nam Việt Nam?",
        options: ["Cây Đào", "Cây Mai", "Cây Quất", "Cây Bưởi"],
        answer: "Cây Mai"
    },
    // Thêm các câu hỏi khác của bạn vào đây!
];

let currentQuestionIndex = 0;
let selectedAnswer = null;

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const resultMessage = document.getElementById('result-message');
const submitButton = document.getElementById('submit-button');

// Hàm tải câu hỏi
function loadQuestion() {
    const currentQuiz = quizData[currentQuestionIndex];
    questionText.textContent = currentQuiz.question;
    optionsContainer.innerHTML = ''; // Xóa các lựa chọn cũ
    selectedAnswer = null;

    // Tạo các nút trả lời
    currentQuiz.options.forEach(option => {
        const button = document.createElement('button');
        button.textContent = option;
        button.onclick = () => selectOption(option, button);
        optionsContainer.appendChild(button);
    });

    // Ẩn kết quả cũ và hiện nút Kiểm Tra
    resultMessage.classList.add('hidden');
    submitButton.style.display = 'block';
}

// Hàm chọn câu trả lời
function selectOption(option, button) {
    selectedAnswer = option;
    // Xóa hiệu ứng "đã chọn" trên tất cả các nút
    document.querySelectorAll('#options-container button').forEach(btn => {
        btn.style.backgroundColor = '#ffb703';
    });
    // Tô màu nút vừa chọn
    button.style.backgroundColor = '#023e8a'; 
}


// Hàm kiểm tra câu trả lời
window.checkAnswer = function() {
    if (selectedAnswer === null) {
        alert("Vui lòng chọn một đáp án trước khi kiểm tra!");
        return;
    }

    const correctAnswer = quizData[currentQuestionIndex].answer;
    submitButton.style.display = 'none'; // Ẩn nút kiểm tra

    if (selectedAnswer === correctAnswer) {
        // HIỂN THỊ DẤU TICK XANH và KÍCH HOẠT PHÁO HOA
        resultMessage.innerHTML = "<span class='correct-icon'></span> Chính xác! Bạn quả là hiểu rõ về Tết Việt Nam!";
        resultMessage.className = 'correct';
        confetti(); 
    } else {
        resultMessage.innerHTML = `😭 Sai rồi. Đáp án đúng là: **${correctAnswer}**. Cố gắng lần sau nhé!`;
        resultMessage.className = 'incorrect';
    }

    resultMessage.classList.remove('hidden');

    // Chuyển câu hỏi sau 3 giây
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion(); // Tải câu hỏi tiếp theo
        } else {
            // Khi hết câu hỏi
            questionText.textContent = "Bạn đã hoàn thành tất cả câu đố!";
            optionsContainer.innerHTML = ''; 
            // Thông báo cuối cùng có dấu tick xanh
            resultMessage.innerHTML = '<span class="correct-icon"></span> Chúc mừng bạn đã hoàn thành thử thách! Chúc mừng năm mới!';
            resultMessage.classList.add('correct'); 
            submitButton.style.display = 'none'; 
        }
    }, 3000); 
}

// Bắt đầu tải câu hỏi đầu tiên khi trang web được load
loadQuestion();