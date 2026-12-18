import { EquipmentsService } from './equipments.service';
import { type CreateEquipmentDto, type UpdateEquipmentDto, type QueryEquipmentsDto } from './schemas/equipment.schema';
export declare class EquipmentsController {
    private readonly equipmentsService;
    constructor(equipmentsService: EquipmentsService);
    findAll(query: QueryEquipmentsDto): {
        data: import("./equipments.data").Equipment[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    findOne(id: number): import("./equipments.data").Equipment;
    create(dto: CreateEquipmentDto): import("./equipments.data").Equipment;
    update(id: number, dto: UpdateEquipmentDto): import("./equipments.data").Equipment;
    remove(id: number): void;
}
