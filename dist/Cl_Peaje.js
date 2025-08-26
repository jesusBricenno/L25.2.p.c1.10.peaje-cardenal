export default class Cl_Peaje {
    cntParcialP = 0;
    cntParcialT = 0;
    cntParcialC = 0;
    cntGeneral = 0;
    acTarifa = 0;
    constructor() {
        this.cntParcialP = 0;
        this.cntParcialT = 0;
        this.cntParcialC = 0;
        this.cntGeneral = 0;
        this.acTarifa = 0;
    }
    procesarVehiculo(v) {
        if (v.tipoV == "1") {
            this.cntParcialP++;
        }
        if (v.tipoV == "2") {
            this.cntParcialT++;
        }
        if (v.tipoV == "3") {
            this.cntParcialC++;
        }
        this.cntGeneral++;
        this.acTarifa += v.tarifaP();
    }
    porcP() {
        return this.cntParcialP * 100 / this.cntGeneral;
    }
    porcT() {
        return this.cntParcialT * 100 / this.cntGeneral;
    }
    porcC() {
        return this.cntParcialC * 100 / this.cntGeneral;
    }
    montTotCobrar() {
        return this.acTarifa * 40 / 100;
    }
}
