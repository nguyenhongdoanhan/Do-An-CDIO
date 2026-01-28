function loadProjects(){
    const list = document.getElementById("projectList");
    list.innerHTML = "";

    const projects = JSON.parse(localStorage.getItem("projects")) || [];

    if(projects.length === 0){
        list.innerHTML = "<p>Bạn chưa có dự án nào.</p>";
        return;
    }

    projects.forEach((p, index) => {
        list.innerHTML += `
            <div class="card">
                <h3>🎧 ${p.title}</h3>
                <p>Loại: ${p.type}</p>
                <audio controls src="${p.audio}"></audio>
                <button onclick="deleteProject(${index})">🗑 Xóa</button>
            </div>
        `;
    });
}

function deleteProject(index){
    let projects = JSON.parse(localStorage.getItem("projects")) || [];
    projects.splice(index, 1);
    localStorage.setItem("projects", JSON.stringify(projects));
    loadProjects();
}
