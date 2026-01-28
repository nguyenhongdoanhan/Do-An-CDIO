function saveProject(){
    const project = {
        title: "Lồng tiếng video",
        type: "Subtitle to Speech",
        audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    };

    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.push(project);
    localStorage.setItem("projects", JSON.stringify(projects));

    alert("Đã lưu dự án!");
}
