const database = 'ielts-mastery-recordings';

function openStore() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(database, 1);
    request.onupgradeneeded = () => request.result.createObjectStore('recordings');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function recordingRequest(mode, operation) {
  const db = await openStore();
  try {
    return await new Promise((resolve, reject) => {
      const transaction = db.transaction('recordings', mode);
      const request = operation(transaction.objectStore('recordings'));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onabort = () => reject(transaction.error ?? new Error('Recording transaction was aborted'));
      transaction.onerror = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

export const loadRecording = id => recordingRequest('readonly', store => store.get(id));
export const storeRecording = (id, blob) => recordingRequest('readwrite', store => store.put(blob, id));

export async function startRecording({ complete, failure, cancelled }) {
  if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
    throw new Error('Microphone recording requires a supported browser and HTTPS or localhost.');
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const release = () => stream.getTracks().forEach(track => track.stop());
  if (cancelled()) {
    release();
    return null;
  }
  try {
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.addEventListener('dataavailable', event => {
      if (event.data.size) chunks.push(event.data);
    });
    recorder.addEventListener('error', event => {
      release();
      failure(event.error);
    }, { once: true });
    recorder.addEventListener('stop', () => {
      release();
      if (chunks.length) complete(new Blob(chunks, { type: recorder.mimeType }));
    }, { once: true });
    recorder.start(1000);
    return () => {
      if (recorder.state !== 'inactive') recorder.stop();
    };
  } catch (error) {
    release();
    throw error;
  }
}
