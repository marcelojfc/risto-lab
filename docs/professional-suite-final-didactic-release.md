# T12 — Chiusura sviluppo della Professional Suite (edizione didattica)

Data: 10 dicembre 2026.

## Perimetro
La Suite integrata 2.0 e i sette strumenti individuali sono congelati a livello funzionale. L'ultima revisione uniforma le denominazioni pubbliche a "Edizione didattica" (IT/ES/EN dove già previsto). Nessuna nuova funzionalità, modifica ai calcoli, al modello dei dati, agli schemi di esportazione o agli URL. Il dominio canonico della Suite integrata resta marcelojfc.github.io. Non è prevista migrazione automatica.

## Evidenze e limiti
- T10: 55 test browser superati, 1 skip preesistente, 0 fallimenti, secondo il checkpoint registrato.
- T11: build/deploy riusciti su entrambi i domini; audit statico dei sorgenti e degli artefatti. Questi risultati si riferiscono ai commit precedenti alla presente revisione.
- T12: modifiche editoriali; una nuova build e regressione browser sono necessarie prima di attestare la nuova distribuzione. L'accesso HTTP ai domini pubblici non è stato verificabile dall'ambiente di lavoro (errore DNS).
- L'edizione 2.0 è didattica, con dati fittizi soltanto. Non costituisce validazione con operatori reali, certificazione alimentare, contabile o commerciale. Le avvertenze di sicurezza e revisione umana restano operative. I dati sono locali al browser. Le indicazioni sugli allergeni non vanno usate per informare il cliente senza un processo di verifica indipendente; per la Matrice rimane il divieto esplicito di impiego per informare il cliente, anche dopo revisione.
- Le denominazioni didattiche non attestano collaudi non svolti. Le versioni tecniche, le chiavi e i formati esistenti non vengono rinominati.

## Criterio di uscita
Completare una sola verifica finale: build e test automatici, navigazione e persistenza nel browser, conferma delle pagine pubbliche. In caso di successo pubblicare l'edizione didattica; in caso di fallimento correggere esclusivamente il blocco riscontrato. Nessun ulteriore ciclo di sviluppo funzionale. La futura validazione professionale con dati reali resta fuori dal perimetro di questa edizione.
Dopo il rilascio, sola manutenzione correttiva, normativa e di sicurezza. La ricerca di nuovi temi/corsi è un progetto separato.
