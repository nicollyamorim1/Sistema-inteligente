
// VITA+ - Inicialização do projeto

console.log("VITA+ iniciado com sucesso!");

// Atualizar o ano automaticamente
const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `VITA+ © ${new Date().getFullYear()} — Projeto de extensão universitária.`;
}

// NAVEGAÇÃO ENTRE AS TELAS
const menuLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const pageId = link.getAttribute("data-page");

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        document.getElementById(pageId).classList.add("active");

        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

/* SISTEMA DE EMERGÊNCIA SOS */

const sosButton = document.getElementById("sosButton");

if (sosButton) {

    sosButton.addEventListener("click", function() {

        const confirmar = confirm(
            "ATENÇÃO!\n\nVocê deseja realmente sinalizar uma emergência?"
        );

        if (confirmar) {

            alert(
                "EMERGÊNCIA SINALIZADA!\n\n" +
                "O sistema registrou sua solicitação.\n" +
                "Entre em contato com os serviços de emergência ou responsáveis."
            );

        }

    });

}

/* CADASTRO DE CONTATOS DE EMERGÊNCIA */

const emergencyForm = document.getElementById("emergencyForm");
const contactList = document.getElementById("contactList");

let emergencyContacts = JSON.parse(
    localStorage.getItem("vitaContacts") || "[]"
);

// MOSTRAR CONTATOS NA TELA
function renderContacts() {

    contactList.innerHTML = "";

    if (emergencyContacts.length === 0) {
        contactList.innerHTML =
            '<p class="empty-contacts">Nenhum contato cadastrado ainda.</p>';
        return;
    }

    emergencyContacts.forEach(function(contact, index) {

        const item = document.createElement("div");
        item.className = "contact-item";

        const avatar = document.createElement("div");
        avatar.className = "contact-avatar";
        avatar.textContent = contact.name
            .split(" ")
            .map(part => part[0])
            .slice(0, 2)
            .join("")
            .toUpperCase();

        const info = document.createElement("div");
        info.className = "contact-info";

        const name = document.createElement("strong");
        name.textContent = contact.name;

        const relation = document.createElement("p");
        relation.textContent = contact.relation;

        const phone = document.createElement("small");
        phone.textContent = contact.phone;

        info.append(name, relation, phone);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-contact";
        deleteButton.textContent = "Excluir";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", function() {
            emergencyContacts.splice(index, 1);

            localStorage.setItem(
                "vitaContacts",
                JSON.stringify(emergencyContacts)
            );

            renderContacts();
        });

        item.append(avatar, info, deleteButton);
        contactList.appendChild(item);

    });
}

// CADASTRAR NOVO CONTATO
emergencyForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const relation = document.getElementById("contactRelation").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();

    if (!name || !relation || !phone) {
        alert("Preencha todos os campos.");
        return;
    }

    const newContact = {
        name: name,
        relation: relation,
        phone: phone
    };

    emergencyContacts.push(newContact);

    localStorage.setItem(
        "vitaContacts",
        JSON.stringify(emergencyContacts)
    );

    emergencyForm.reset();

    renderContacts();

    alert("Contato cadastrado com sucesso!");
});

// CARREGAR CONTATOS SALVOS
renderContacts();


/* INTEGRAÇÃO DOS SENSORES, HISTÓRICO E ALERTAS */

const updateSensorsButton = document.getElementById("updateSensorsButton");

const historyList = document.getElementById("historyList");
const alertList = document.getElementById("alertList");

const sensorReadings = [
    {
        movement: "Normal",
        temperature: "22°C",
        door: "Fechada",
        presence: "Normal"
    },
    {
        movement: "Movimento detectado",
        temperature: "23°C",
        door: "Fechada",
        presence: "Presença detectada"
    },
    {
        movement: "Normal",
        temperature: "22°C",
        door: "Aberta",
        presence: "Normal"
    }
];

// Última leitura conhecida
let currentReading = 0;

// Recuperar registros salvos
let historyRecords = JSON.parse(
    localStorage.getItem("vitaHistory") || "[]"
);

let alertRecords = JSON.parse(
    localStorage.getItem("vitaAlerts") || "[]"
);

// Salvar os registros
function saveSensorRecords() {
    localStorage.setItem(
        "vitaHistory",
        JSON.stringify(historyRecords)
    );

    localStorage.setItem(
        "vitaAlerts",
        JSON.stringify(alertRecords)
    );
}

// Mostrar histórico
function renderHistory() {

    if (!historyList) return;

    historyList.innerHTML = "";

    if (historyRecords.length === 0) {
        historyList.textContent = "Nenhuma atividade registrada ainda.";
        return;
    }

    historyRecords.forEach(function(record) {

        const item = document.createElement("div");
        item.className = "history-item";

        const time = document.createElement("div");
        time.className = "history-time";
        time.textContent = record.time;

        const marker = document.createElement("div");
        marker.className = "history-marker " +
            (record.attention ? "attention-marker" : "normal-marker");

        const info = document.createElement("div");
        info.className = "history-info";

        const title = document.createElement("strong");
        title.textContent = record.title;

        const description = document.createElement("p");
        description.textContent = record.description;

        const sensor = document.createElement("small");
        sensor.textContent = record.sensor;

        info.append(title, description, sensor);

        const status = document.createElement("span");
        status.className = record.attention
            ? "history-status attention-status"
            : "history-status";

        status.textContent = record.attention ? "Atenção" : "Normal";

        item.append(time, marker, info, status);
        historyList.appendChild(item);

    });
}

// Mostrar alertas
function renderAlerts() {

    if (!alertList) return;

    alertList.innerHTML = "";

    if (alertRecords.length === 0) {
        alertList.textContent = "Nenhum alerta registrado ainda.";
        return;
    }

    alertRecords.forEach(function(record) {

        const item = document.createElement("div");
        item.className = "alert-item";

        const symbol = document.createElement("div");
        symbol.className = record.attention
            ? "alert-symbol warning"
            : "alert-symbol info";

        symbol.textContent = record.attention ? "!" : "i";

        const info = document.createElement("div");
        info.className = "alert-info";

        const title = document.createElement("strong");
        title.textContent = record.title;

        const description = document.createElement("p");
        description.textContent = record.description;

        const time = document.createElement("small");
        time.textContent = record.time;

        info.append(title, description, time);

        const tag = document.createElement("span");
        tag.className = record.attention
            ? "alert-tag warning-tag"
            : "alert-tag info-tag";

        tag.textContent = record.attention ? "Atenção" : "Informativo";

        item.append(symbol, info, tag);
        alertList.appendChild(item);

    });
}

// Atualizar as telas
function renderSensorRecords() {
    renderHistory();
    renderAlerts();
}

// Registrar alteração de um sensor
function registerSensorChange(sensor, oldValue, newValue) {

    const sensorNames = {
        movement: "Sensor de movimento",
        temperature: "Sensor de temperatura",
        door: "Sensor de porta",
        presence: "Sensor de presença"
    };

    const locations = {
        movement: "Sala",
        temperature: "Quarto",
        door: "Entrada",
        presence: "Cozinha"
    };

    const attention =
        newValue === "Movimento detectado" ||
        newValue === "Aberta" ||
        newValue === "Presença detectada";

    const now = new Date();

    const time = now.toLocaleTimeString("pt-BR", {
        hour: "2-digit",
        minute: "2-digit"
    });

    const record = {
        title: sensorNames[sensor] + ": " + newValue,
        description: "Alteração identificada em " + locations[sensor] + ".",
        sensor: sensorNames[sensor],
        time: time,
        attention: attention
    };

    historyRecords.unshift(record);
    historyRecords = historyRecords.slice(0, 30);

    // Gerar alerta para alterações importantes
    if (attention) {
        alertRecords.unshift(record);
        alertRecords = alertRecords.slice(0, 30);
    }

    saveSensorRecords();
}

// Botão de atualização
if (updateSensorsButton) {

    updateSensorsButton.addEventListener("click", function() {

        const previous = sensorReadings[currentReading];

        currentReading++;

        if (currentReading >= sensorReadings.length) {
            currentReading = 0;
        }

        const reading = sensorReadings[currentReading];

        const sensors = [
            "movement",
            "temperature",
            "door",
            "presence"
        ];

        sensors.forEach(function(sensor) {

            if (previous[sensor] !== reading[sensor]) {
                registerSensorChange(
                    sensor,
                    previous[sensor],
                    reading[sensor]
                );
            }

        });

        document.getElementById("movementSensor").textContent =
            reading.movement;

        document.getElementById("temperatureSensor").textContent =
            reading.temperature;

        document.getElementById("doorSensor").textContent =
            reading.door;

        document.getElementById("presenceSensor").textContent =
            reading.presence;

        document.getElementById("sensorUpdateTime").textContent =
            "Última atualização: " +
            new Date().toLocaleTimeString("pt-BR", {
                hour: "2-digit",
                minute: "2-digit"
            });

        renderSensorRecords();

    });

}

// Carregar registros ao abrir o sistema
renderSensorRecords();

/* =================================
   REGISTRO DO SERVICE WORKER
================================= */

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function() {
        navigator.serviceWorker.register("./service-worker.js")
            .then(function(registration) {
                console.log("VITA+ preparado para funcionar offline!");
                console.log("Service Worker:", registration.scope);
            })
            .catch(function(error) {
                console.error("Erro ao registrar Service Worker:", error);
            });
    });
}

