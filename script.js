
const tasks = [
["Unit I", "Forensic Investigation Process"],
["Unit I", "Classification of Cyber Crimes"],
["Unit I", "Forensic Duplication and Data Acquisition"],
["Unit II", "Chain of Custody"],
["Unit II", "Digital Evidence and Crime Scene Processing"],
["Unit II", "Computer Forensic Tools"],
["Unit III", "Validation, Data Hiding and Live Acquisition"],
["Unit III", "Email Investigation"],
["Unit III", "Forensic Report Writing"],
["Unit IV", "Mobile Device Forensics"],
["Unit IV", "Mobile Forensics Tools"],
["Unit IV", "Cloud Forensics"],
["Unit V", "Ethical Hacking and Reconnaissance"],
["Unit V", "Network Scanning and Enumeration"],
["Unit V", "Malware Threats and Sniffing"]
];

let progress = JSON.parse(
    localStorage.getItem("cyberProgress") || "{}"
);

function save() {
    localStorage.setItem(
        "cyberProgress",
        JSON.stringify(progress)
    );
}

function render() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, i) => {
        const completed = !!progress[i];

        const div = document.createElement("div");
        div.className = "task" + (completed ? " done" : "");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = completed;

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                progress[i] = true;
            } else {
                delete progress[i];
            }

            save();
            render();
        });

        const info = document.createElement("div");
        info.className = "task-info";

        const title = document.createElement("h3");
        title.textContent = `Day ${i + 1} – ${task[1]}`;

        const subtitle = document.createElement("p");
        subtitle.textContent = `${task[0]} · 2 Hours`;

        info.append(title, subtitle);

        const status = document.createElement("button");
        status.textContent = completed ? "Completed ✓" : "Pending";

        div.append(checkbox, info, status);
        list.appendChild(div);
    });

    updateDashboard();
}

function updateDashboard() {
    const completed = Object.values(progress).filter(Boolean).length;
    const percent = Math.round(completed / tasks.length * 100);

    document.getElementById("completed").textContent =
        `${completed}/15`;

    document.getElementById("percentage").textContent =
        `${percent}%`;

    document.getElementById("remaining").textContent =
        15 - completed;

    document.getElementById("hours").textContent =
        `${completed * 2}/30`;

    document.getElementById("mainBar").style.width =
        percent + "%";

    document.getElementById("progressText").textContent =
        `${percent}% completed`;

    document.getElementById("firstBadge").classList.toggle(
        "unlocked", completed >= 1
    );

    document.getElementById("fiveBadge").classList.toggle(
        "unlocked", completed >= 5
    );

    document.getElementById("tenBadge").classList.toggle(
        "unlocked", completed >= 10
    );

    document.getElementById("allBadge").classList.toggle(
        "unlocked", completed === 15
    );
}

render();
