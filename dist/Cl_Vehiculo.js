export default class Cl_Vehiculo {
    _placa = "";
    _tipoV = "";
    constructor(placa, tipoV) {
        this.placa = placa;
        this.tipoV = tipoV;
    }
    set placa(placa) {
        this._placa = placa;
    }
    get placa() {
        return this._placa;
    }
    set tipoV(tipoV) {
        this._tipoV = tipoV;
    }
    get tipoV() {
        return this._tipoV;
    }
    tarifaP() {
        if (this.tipoV == "1")
            return 10;
        else if (this.tipoV == "2")
            return 20;
        else if (this.tipoV == "3")
            return 50;
        else
            return 0;
    }
}
