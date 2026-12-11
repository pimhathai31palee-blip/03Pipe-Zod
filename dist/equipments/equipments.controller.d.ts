import { CreateEquipmentDto } from './dto/create-equipment.dto';
import { UpdateEquipmentDto } from './dto/update-equipment.dto';
import { EquipmentsService } from './equipments.service';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    findAll(type?: string, status?: string, page?: string, limit?: string): {
        data: import("./equipments.data").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    search(q?: string): {
        data: import("./equipments.data").Equipment[];
    };
    findOne(id: number): import("./equipments.data").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data").Equipment;
    remove(id: number): void;
}
