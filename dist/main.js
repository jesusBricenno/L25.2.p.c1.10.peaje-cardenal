import Cl_Vehiculo from "./Cl_Vehiculo.js";
import Cl_Peaje from "./Cl_Peaje.js";
const v1 = new Cl_Vehiculo("KBS11E", "1");
const v2 = new Cl_Vehiculo("XXES12", "2");
const v3 = new Cl_Vehiculo("YXZQE1", "3");
const v4 = new Cl_Vehiculo("KBS23E", "1");
const p = new Cl_Peaje();
p.procesarVehiculo(v1);
p.procesarVehiculo(v2);
p.procesarVehiculo(v3);
p.procesarVehiculo(v4);
alert("Vehículo con placa " + v1.placa + " su tarifa a pagar " + v1.tarifaP() + "Bs.");
alert("Vehículo con placa " + v2.placa + " su tarifa a pagar " + v2.tarifaP() + "Bs.");
alert("Vehículo con placa " + v3.placa + " su tarifa a pagar " + v3.tarifaP() + "Bs.");
alert("Vehículo con placa " + v4.placa + " su tarifa a pagar " + v4.tarifaP() + "Bs.");
alert("Porcentaje de vehículo tipo particular: " + p.porcP() + "%.");
alert("Porcentaje de vehículo tipo transporte: " + p.porcT() + "%.");
alert("Porcentaje de vehículo tipo carga : " + p.porcC() + "%");
alert("Monto total para el municipio: " + p.montTotCobrar() + "Bs.");
let salida = document.getElementById("salida");
if (salida)
    salida.innerHTML = `Vehículo con placa ${v1.placa} su tarifa a pagar ${v1.tarifaP()}Bs.<br>` +
        `Vehículo con placa ${v2.placa} su tarifa a pagar ${v2.tarifaP()}Bs.<br>` +
        `Vehículo con placa ${v3.placa} su tarifa a pagar ${v3.tarifaP()}Bs.<br>` +
        `Vehículo con placa ${v4.placa} su tarifa a pagar ${v4.tarifaP()}Bs.<br><br><br>` +
        `Porcentaje de vehículo tipo particular: ${p.porcP()}%<br>` +
        `Porcentaje de vehículo tipo transporte: ${p.porcT()}%<br>` +
        `Porcentaje de vehículo tipo carga : ${p.porcC()}%<br>` +
        `Monto total para el municipio: ${p.montTotCobrar()}Bs.`;
