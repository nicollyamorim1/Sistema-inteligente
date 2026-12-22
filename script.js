

/* ==========================================
   VITA+ | SISTEMA DE MONITORAMENTO
   JavaScript principal
========================================== */

// INICIALIZAÇÃO
console.log("VITA+ iniciado com sucesso!");

// ==========================================
// ATUALIZAÇÃO DO RODAPÉ
// ==========================================

const footer = document.querySelector("footer");

if (footer) {
    footer.innerHTML = `VITA+ © ${new Date().getFullYear()} — Projeto de extensão universitária.`;
}

// ==========================================
// NAVEGAÇÃO ENTRE AS TELAS
// ==========================================

const menuLinks = document.querySelectorAll("[data-page]");
const pages = document.querySelectorAll(".page");

menuLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        const pageId = link.getAttribute("data-page");
        const targetPage = document.getElementById(pageId);

        if (!targetPage) return;

        pages.forEach(function(page) {
            page.classList.remove("active");
        });

        targetPage.classList.add("active");

        menuLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});

// ==========================================
// SISTEMA DE EMERGÊNCIA SOS
// ==========================================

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

// ==========================================
// CADASTRO DE CONTATOS DE EMERGÊNCIA
// ==========================================

const emergencyForm = document.getElementById("emergencyForm");
const contactList = document.getElementById("contactList");

let emergencyContacts = JSON.parse(
    localStorage.getItem("vitaContacts") || "[]"
);

// MOSTRAR CONTATOS NA TELA
function renderContacts() {

    if (!contactList) return;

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
if (emergencyForm) {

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

}

// CARREGAR CONTATOS SALVOS
renderContacts();

// ==========================================
// SENSORES, HISTÓRICO E ALERTAS
// ==========================================

const updateSensorsButton = document.getElementById("updateSensorsButton");

const historyList = document.getElementById("historyList");
const alertList = document.getElementById("alertList");

// LEITURAS SIMULADAS DOS SENSORES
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

// ÚLTIMA LEITURA CONHECIDA
let currentReading = 0;

// RECUPERAR REGISTROS SALVOS
let historyRecords = JSON.parse(
    localStorage.getItem("vitaHistory") || "[]"
);

let alertRecords = JSON.parse(
    localStorage.getItem("vitaAlerts") || "[]"
);

// ==========================================
// SALVAR REGISTROS
// ==========================================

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

// ==========================================
// MOSTRAR HISTÓRICO
// ==========================================

function renderHistory() {

    if (!historyList) return;

    historyList.innerHTML = "";

    if (historyRecords.length === 0) {

        historyList.textContent =
            "Nenhuma atividade registrada ainda.";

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

        status.textContent = record.attention
            ? "Atenção"
            : "Normal";

        item.append(time, marker, info, status);

        historyList.appendChild(item);

    });

}

// ==========================================
// MOSTRAR ALERTAS
// ==========================================

function renderAlerts() {

    if (!alertList) return;

    alertList.innerHTML = "";

    if (alertRecords.length === 0) {

        alertList.textContent =
            "Nenhum alerta registrado ainda.";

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

        tag.textContent = record.attention
            ? "Atenção"
            : "Informativo";

        item.append(symbol, info, tag);

        alertList.appendChild(item);

    });

}

// ATUALIZAR AS TELAS
function renderSensorRecords() {

    renderHistory();
    renderAlerts();

}

// ==========================================
// REGISTRAR ALTERAÇÃO DE UM SENSOR
// ==========================================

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

        description:
            "Alteração identificada em " + locations[sensor] + ".",

        sensor: sensorNames[sensor],

        time: time,

        attention: attention

    };

    historyRecords.unshift(record);

    historyRecords = historyRecords.slice(0, 30);

    // GERAR ALERTA PARA ALTERAÇÕES IMPORTANTES
    if (attention) {

        alertRecords.unshift(record);

        alertRecords = alertRecords.slice(0, 30);

        // NOTIFICAÇÃO DO NAVEGADOR
        if (
            "Notification" in window &&
            Notification.permission === "granted"
        ) {

            new Notification("Alerta VITA+", {

                body: record.title + " " + record.description

            });

        }

    }

    saveSensorRecords();

}

// ==========================================
// BOTÃO DE ATUALIZAÇÃO DOS SENSORES
// ==========================================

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

        // VERIFICAR ALTERAÇÕES
        sensors.forEach(function(sensor) {

            if (previous[sensor] !== reading[sensor]) {

                registerSensorChange(
                    sensor,
                    previous[sensor],
                    reading[sensor]
                );

            }

        });

        // ATUALIZAR VALORES NA TELA
        const movementSensor = document.getElementById("movementSensor");
        const temperatureSensor = document.getElementById("temperatureSensor");
        const doorSensor = document.getElementById("doorSensor");
        const presenceSensor = document.getElementById("presenceSensor");
        const sensorUpdateTime = document.getElementById("sensorUpdateTime");

        if (movementSensor) {
            movementSensor.textContent = reading.movement;
        }

        if (temperatureSensor) {
            temperatureSensor.textContent = reading.temperature;
        }

        if (doorSensor) {
            doorSensor.textContent = reading.door;
        }

        if (presenceSensor) {
            presenceSensor.textContent = reading.presence;
        }

        if (sensorUpdateTime) {

            sensorUpdateTime.textContent =
                "Última atualização: " +
                new Date().toLocaleTimeString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit"
                });

        }

        renderSensorRecords();

    });

}

// CARREGAR REGISTROS AO ABRIR O SISTEMA
renderSensorRecords();

// ==========================================
// REGISTRO DO SERVICE WORKER
// ==========================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./service-worker.js")

            .then(function(registration) {

                console.log(
                    "VITA+ preparado para funcionar offline!"
                );

                console.log(
                    "Service Worker:",
                    registration.scope
                );

            })

            .catch(function(error) {

                console.error(
                    "Erro ao registrar Service Worker:",
                    error
                );

            });

    });

}

// ==========================================
// LOCALIZAÇÃO DA RESIDÊNCIA
// ==========================================

const residenceAddress = document.getElementById("residenceAddress");

const showResidenceLocation =
    document.getElementById("showResidenceLocation");

const residenceMap = document.getElementById("residenceMap");

const mapMessage = document.getElementById("mapMessage");

// MOSTRAR LOCALIZAÇÃO NO MAPA
if (showResidenceLocation) {

    showResidenceLocation.addEventListener("click", function() {

        const address = residenceAddress.value.trim();

        if (address === "") {

            alert("Digite o endereço da residência.");

            return;

        }

        const encodedAddress = encodeURIComponent(address);

        if (residenceMap) {

            residenceMap.src =
                "https://maps.google.com/maps?q=" +
                encodedAddress +
                "&output=embed";

            residenceMap.style.display = "block";

        }

        if (mapMessage) {
            mapMessage.style.display = "none";
        }

        localStorage.setItem(
            "vitaResidenceAddress",
            address
        );

    });

}

// RECUPERAR ENDEREÇO SALVO
const savedResidenceAddress =
    localStorage.getItem("vitaResidenceAddress");

if (savedResidenceAddress && residenceAddress) {

    residenceAddress.value = savedResidenceAddress;

    const encodedAddress =
        encodeURIComponent(savedResidenceAddress);

    if (residenceMap) {

        residenceMap.src =
            "https://maps.google.com/maps?q=" +
            encodedAddress +
            "&output=embed";

        residenceMap.style.display = "block";

    }

    if (mapMessage) {
        mapMessage.style.display = "none";
    }

}

// ==========================================
// ROTA ATÉ A RESIDÊNCIA
// ==========================================

const openResidenceRoute =
    document.getElementById("openResidenceRoute");

if (openResidenceRoute) {

    openResidenceRoute.addEventListener("click", function() {

        const address =
            document.getElementById("residenceAddress").value.trim();

        if (address === "") {

            alert(
                "Primeiro, cadastre o endereço da residência."
            );

            return;

        }

        const destination = encodeURIComponent(address);

        const googleMapsUrl =
            "https://www.google.com/maps/dir/?api=1&destination=" +
            destination;

        window.open(googleMapsUrl, "_blank");

    });

}

// ==========================================
// NOTIFICAÇÕES DO VITA+
// ==========================================

const enableNotifications =
    document.getElementById("enableNotifications");

const notificationStatus =
    document.getElementById("notificationStatus");

if (enableNotifications) {

    enableNotifications.addEventListener("click", async function() {

        if (!("Notification" in window)) {

            if (notificationStatus) {

                notificationStatus.textContent =
                    "Seu navegador não oferece suporte a notificações.";

            }

            return;

        }

        const permission = await Notification.requestPermission();

        if (permission === "granted") {

            if (notificationStatus) {

                notificationStatus.textContent =
                    "Notificações ativadas com sucesso!";

            }

            new Notification("VITA+", {

                body:
                    "As notificações do monitoramento estão ativadas."

            });

        } else if (permission === "denied") {

            if (notificationStatus) {

                notificationStatus.textContent =
                    "Permissão negada. Altere nas configurações do navegador.";

            }

        } else {

            if (notificationStatus) {

                notificationStatus.textContent =
                    "Você ainda não autorizou as notificações.";

            }

        }

    });

}

// ==========================================
// FIM DO JAVASCRIPT - VITA+
// ==========================================

console.log("Sistema VITA+ carregado completamente.");

