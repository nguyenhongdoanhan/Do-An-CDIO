function saveProject(){
    const project = {
        title: "Audio từ văn bản",
        type: "Text to Speech",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    };

    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.push(project);
    localStorage.setItem("projects", JSON.stringify(projects));

    alert("Đã lưu vào dự án!");
}
