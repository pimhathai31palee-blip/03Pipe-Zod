import { MenusService } from './menus.service';
import { type CreateMenuDto, type UpdateMenuDto, type QueryMenusDto } from './schemas/menu.schema';
export declare class MenusController {
    private readonly menusService;
    constructor(menusService: MenusService);
    findAll(query: QueryMenusDto): {
        data: import("./menus.data").Menu[];
        meta: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
    findOne(id: number): import("./menus.data").Menu;
    create(dto: CreateMenuDto): import("./menus.data").Menu;
    update(id: number, dto: UpdateMenuDto): import("./menus.data").Menu;
    remove(id: number): void;
}
