import Cl_Vehiculo from "./Cl_Vehiculo.js"
export default class Cl_Peaje{
    private cntParcialP: number = 0
    private cntParcialT: number = 0
    private cntParcialC: number = 0
    private cntGeneral: number = 0
    private acTarifa: number = 0
    constructor(){
        this.cntParcialP = 0;
        this.cntParcialT = 0;
        this.cntParcialC = 0;
        this.cntGeneral = 0;
        this.acTarifa = 0;
    }
    
    procesarVehiculo( v:Cl_Vehiculo):void{
        if(v.tipoV=="1"){ 
            this.cntParcialP++}
        if(v.tipoV=="2"){
            this.cntParcialT++}
        if(v.tipoV=="3"){ 
            this.cntParcialC++}
        this.cntGeneral++
        this.acTarifa += v.tarifaP()
    }

    porcP():number{
        return this.cntParcialP*100/this.cntGeneral
    }
    porcT():number{
        return this.cntParcialT*100/this.cntGeneral
    }
    porcC():number{
        return this.cntParcialC*100/this.cntGeneral
    }
    montTotCobrar():number{
        return this.acTarifa*40/100
    }
}