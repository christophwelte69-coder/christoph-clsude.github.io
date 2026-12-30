# Würfel Extrem

Würfelspiel mit fünf 6er-Würfeln und einem 10er-Würfel (22 Felder, 3 Chips).

- `Wuerfel-Extrem_1.html`: aktuelle Version 1; `index.html` ist immer eine Kopie der neuesten Version.
- `Spielplan-10x15_1.pdf`, `Spielplan-A4-4Stueck_1.pdf`: Spielplan zum Ausdrucken (sind auch in der App enthalten).
- Online: kein eigener Server. Die Geräte tauschen Nachrichten über fünf öffentliche MQTT-Vermittler aus (shiftr.io, Eclipse, EMQX, HiveMQ, Mosquitto), Ende-zu-Ende verschlüsselt mit einem Schlüssel aus dem Raumcode. Gespeicherte Stände verfallen dort meist nach 7 Tagen.
