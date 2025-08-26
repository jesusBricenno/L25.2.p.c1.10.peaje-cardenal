export default class Cl_Vehiculo{
    private _placa: string="";
    private _tipoV: string="";
    constructor(placa:string,tipoV:string){
        this.placa=  placa;
        this.tipoV= tipoV;
    }
    set placa(placa: string){
        this._placa= placa;
    }
    get placa(): string{
        return this._placa;
    }
    set tipoV(tipoV: string){
        this._tipoV= tipoV;
    }
    get tipoV(): string{
        return this._tipoV;
    }

    tarifaP(): number{
        if(this.tipoV=="1")
            return 10
            else if(this.tipoV=="2")
                return 20
                else if(this.tipoV=="3")
                    return 50
                else return 0;
    }
}