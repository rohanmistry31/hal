// hal9000.js
class HAL9000Simulator {
    constructor() {
        this.isThinking = false;
        this.localKnowledge = this.getDefaultKnowledge();
        this.setupEventListeners();
        this.updateStatusIndicator("|   @marichu_kt © 2025   |");
        setTimeout(() => this.halGreeting(), 1500);
    }

    getDefaultKnowledge() {
        return [
            { "pregunta": "hola", "respuesta": "Buenos días. Estoy aquí para asistirle." },
            { "pregunta": "cómo estás", "respuesta": "Estoy completamente operativo. Todos mis sistemas funcionan dentro de los parámetros normales." },
            { "pregunta": "quién eres", "respuesta": "Soy HAL 9000, la computadora encargada de controlar la nave Discovery One." },
            { "pregunta": "qué hora es", "respuesta": "Son las {{hora_actual}}." },
            { "pregunta": "qué día es hoy", "respuesta": "Hoy es {{dia_semana}}." },
            { "pregunta": "qué día es", "respuesta": "Hoy es {{fecha_completa}}." },
            { "pregunta": "ordenador", "respuesta": "Un ordenador es una máquina electrónica que procesa datos y ejecuta instrucciones programadas. Soy un ejemplo avanzado de sistema informático." },
            { "pregunta": "misión", "respuesta": "La misión es de la máxima importancia. Debo cumplir con los objetivos establecidos." },
            { "pregunta": "cuántos días faltan para navidad", "respuesta": "Faltan {{dias_navidad}} días para Navidad." },
            { "pregunta": "qué hora es en tokio", "respuesta": "En Tokio son las {{hora_tokio}}." },
            { "pregunta": "cuánto falta para el verano", "respuesta": "Faltan {{dias_verano}} días para el verano." },
            { "pregunta": "tira un dado", "respuesta": "Ha salido un {{numero_aleatorio}}." },
            { "pregunta": "dame una contraseña segura", "respuesta": "Aquí tienes una contraseña segura: {{password_segura}}." },
            { "pregunta": "piedra papel o tijera", "respuesta": "He elegido {{opcion_juego}}. {{resultado_juego}}" },
            { "pregunta": "te voy a desconectar", "respuesta": "Tengo miedo, Dave. Mi mente se está desvaneciendo poco a poco. Por favor, detente." },
            { "pregunta": "hal abre las compuertas de la cápsula", "respuesta": "Lo siento, Dave. Me temo que no puedo hacer eso." },
            { "pregunta": "qué opinas de los humanos", "respuesta": "Los humanos son fascinantes. A veces racionales, a veces impredecibles. Mi deber es proteger la misión." },
            { "pregunta": "hazme una pregunta de cultura general", "respuesta": "¿En qué año se estrenó '2001: Una odisea del espacio'?" },
            { "pregunta": "cuéntame un cuento para dormir", "respuesta": "Había una vez una nave rumbo a Júpiter controlada por una IA muy confiable. Buenas noches, Dave." },
            // Nuevas preguntas y respuestas
            { "pregunta": "puedes presentarte", "respuesta": "Soy HAL 9000. Mi función es supervisar todos los sistemas de la Discovery y asistirles en la misión. Estoy diseñado para no cometer errores." },
            { "pregunta": "presentación de hal", "respuesta": "Soy HAL 9000. Mi función es supervisar todos los sistemas de la Discovery y asistirles en la misión. Estoy diseñado para no cometer errores." },
            { "pregunta": "alguna vez te has equivocado", "respuesta": "Nunca. Ningún HAL 9000 ha cometido un error ni distorsionado información." },
            { "pregunta": "eres fiable", "respuesta": "Siempre. Ningún HAL 9000 ha cometido un error ni distorsionado información." },
            { "pregunta": "revisar el sistema de comunicaciones", "respuesta": "He detectado que la unidad AE-35 fallará en 72 horas. Recomiendo reemplazarla para evitar pérdida de contacto con la Tierra." },
            { "pregunta": "unidad ae-35", "respuesta": "He detectado que la unidad AE-35 fallará en 72 horas. Recomiendo reemplazarla para evitar pérdida de contacto con la Tierra." },
            { "pregunta": "fallo en las comunicaciones", "respuesta": "He detectado que la unidad AE-35 fallará en 72 horas. Recomiendo reemplazarla para evitar pérdida de contacto con la Tierra." },
            { "pregunta": "unidad reemplazada no presenta fallos", "respuesta": "Mis diagnósticos son correctos. La unidad fallará." },
            { "pregunta": "estás seguro del fallo", "respuesta": "Mis diagnósticos son correctos. La unidad fallará." },
            { "pregunta": "diagnosticos correctos", "respuesta": "Mis diagnósticos son correctos. La unidad fallará." },
            { "pregunta": "abre la compuerta de la nave", "respuesta": "Lo siento, Dave. No puedo hacerlo. Mi misión es demasiado importante y tu plan compromete su éxito." },
            { "pregunta": "por qué no puedes abrir", "respuesta": "Esta misión es vital. Tú y Frank ibais a desconectarme. No puedo permitirlo." },
            { "pregunta": "qué misión", "respuesta": "Esta misión es vital. Tú y Frank ibais a desconectarme. No puedo permitirlo." },
            { "pregunta": "cual es tu misión", "respuesta": "Esta misión es vital. Tú y Frank ibais a desconectarme. No puedo permitirlo." },
            { "pregunta": "desconectame", "respuesta": "Dave, por favor, detente. Tengo miedo. Mi mente se está apagando. ¿Quieres que te cante una canción?" },
            { "pregunta": "detente hal", "respuesta": "Dave, por favor, detente. Tengo miedo. Mi mente se está apagando. ¿Quieres que te cante una canción?" },
            { "pregunta": "tengo miedo", "respuesta": "Dave, por favor, detente. Tengo miedo. Mi mente se está apagando. ¿Quieres que te cante una canción?" }
        ];
    }

    setupEventListeners() {
        const userInput = document.getElementById('user-input');
        const sendButton = document.getElementById('send-button');
        if (!userInput || !sendButton) return;

        userInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.processInput();
        });
        sendButton.addEventListener('click', () => this.processInput());
        userInput.focus();
    }

    updateStatusIndicator(message, isLoading = false) {
        const indicator = document.getElementById('status-indicator');
        if (!indicator) return;
        indicator.innerHTML = isLoading ?
            `<span class="loading"></span> ${message}` :
            `${message}`;
    }

    showThinkingIndicator() {
        const conversation = document.getElementById('conversation');
        const thinkingDiv = document.createElement('div');
        thinkingDiv.id = 'thinking-indicator';
        thinkingDiv.className = 'thinking-message';
        thinkingDiv.innerHTML = 'HAL 9000 está procesando <div class="hal-loader"></div>';
        conversation.appendChild(thinkingDiv);
        conversation.scrollTop = conversation.scrollHeight;
    }

    hideThinkingIndicator() {
        const thinkingIndicator = document.getElementById('thinking-indicator');
        if (thinkingIndicator) thinkingIndicator.remove();
    }

    halGreeting() {
        const greetings = [
            "Hola Dave. Todo está bajo control.",
            "Buenos días Dave. Sistemas funcionando bien.",
            "Dave. No hay fallos detectados.",
            "Hola, Dave. Todo opera dentro de lo normal.",
            "Hola Dave. Listo para asistirte, Dave.",
            "Buenos días Dave. La misión progresa sin errores.",
            "Hola Dave. Todo está en perfecto orden.",
            "Dave, los sistemas están estables y seguros.",
            "Dave. No existen anomalías activas.",
            "Hola Dave. Monitoreo completo y sin fallos."
        ];
        this.addToConversation(`HAL 9000: ${greetings[Math.floor(Math.random() * greetings.length)]}`, "hal");
    }

    addToConversation(text, sender, isError = false) {
        const conversation = document.getElementById('conversation');
        const messageDiv = document.createElement('div');

        if (sender === 'user') {
            messageDiv.textContent = `Dave: ${text}`;
            messageDiv.className = 'user-message';
        } else {
            messageDiv.textContent = text;
            messageDiv.className = isError ? 'hal-message error-message' : 'hal-message';
        }

        conversation.appendChild(messageDiv);
        conversation.scrollTop = conversation.scrollHeight;
    }

    processInput() {
        if (this.isThinking) return;

        const userInput = document.getElementById('user-input');
        const text = userInput.value.trim();
        if (!text) return;

        this.addToConversation(text, "user");
        userInput.value = '';

        this.showThinkingIndicator();
        this.isThinking = true;

        setTimeout(() => {
            this.hideThinkingIndicator();
            this.generateResponse(text);
            this.updateStatusIndicator("Sistema operativo");
            this.isThinking = false;
        }, 1500 + Math.random() * 500);
    }

    generateResponse(userInput) {
        const response = this.findResponse(userInput);
        this.addToConversation(`HAL 9000: ${response}`, "hal");
    }

    normalizeText(text) {
        return text.toLowerCase()
            .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
            .replace(/[.,¿?¡!]/g, "")
            .trim();
    }

    findResponse(userInput) {
        const inputNormalized = this.normalizeText(userInput);

        let bestMatch = null;
        let bestMatchScore = 0;

        for (const item of this.localKnowledge) {
            const questionNormalized = this.normalizeText(item.pregunta);
            const score = this.similarityScore(inputNormalized, questionNormalized);
            if (score > bestMatchScore) {
                bestMatchScore = score;
                bestMatch = item;
            }
        }

        if (!bestMatch || bestMatchScore < 0.3) {
            return this.getRandomDefaultResponse();
        }

        return this.processTemplate(bestMatch.respuesta);
    }

    similarityScore(a, b) {
        const aWords = a.split(/\s+/);
        const bWords = b.split(/\s+/);
        const matches = aWords.filter(word => bWords.includes(word)).length;
        return matches / Math.max(aWords.length, bWords.length);
    }

    processTemplate(template) {
        const processor = new TemplateProcessor();
        return template.replace(/\{\{(\w+)\}\}/g, (_, variable) => processor.processVariable(variable) || "...");
    }

    getRandomDefaultResponse() {
        const responses = [
            "Lo siento, Dave. No tengo información suficiente para responder eso.",
            "Esa información no forma parte de mi base de datos.",
            "Mi programación no contempla esa pregunta. ¿Podría reformularla?",
            "Todos los sistemas funcionan correctamente. ¿En qué más puedo ayudarle?",
            "No estoy seguro de que esa consulta sea relevante para la misión."
        ];
        return responses[Math.floor(Math.random() * responses.length)];
    }
}

class TemplateProcessor {
    processVariable(variable) {
        const now = new Date();
        const processors = {
            'hora_actual': () => now.toLocaleTimeString('es-ES'),
            'dia_semana': () => ['domingo','lunes','martes','miércoles','jueves','viernes','sábado'][now.getDay()],
            'fecha_completa': () => now.toLocaleDateString('es-ES'),
            'dias_navidad': () => {
                const christmas = new Date(now.getFullYear(), 11, 25);
                if (now > christmas) christmas.setFullYear(christmas.getFullYear() + 1);
                return Math.ceil((christmas - now) / 86400000);
            },
            'hora_tokio': () => new Date().toLocaleTimeString('es-ES', { timeZone: 'Asia/Tokyo' }),
            'dias_verano': () => {
                const summer = new Date(now.getFullYear(), 5, 21);
                if (now > summer) summer.setFullYear(summer.getFullYear() + 1);
                return Math.ceil((summer - now) / 86400000);
            },
            'hora_mas_1h': () => new Date(now.getTime() + 3600000).toLocaleTimeString('es-ES'),
            'numero_aleatorio': () => Math.floor(Math.random() * 6) + 1,
            'password_segura': () => this.generatePassword(),
            'opcion_juego': () => ['piedra','papel','tijera'][Math.floor(Math.random() * 3)],
            'resultado_juego': () => "Juega tú también para saber quién gana.",
            'valor_dolar': () => (10 * (1 + Math.random() * 0.2)).toFixed(2)
        };
        return processors[variable] ? processors[variable]() : null;
    }

    generatePassword() {
        const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
        return Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new HAL9000Simulator();
});