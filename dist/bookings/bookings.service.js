"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingsService = void 0;
const common_1 = require("@nestjs/common");
const bookings_data_1 = require("./bookings.data");
let BookingsService = class BookingsService {
    items = [...bookings_data_1.bookings];
    nextId = 11;
    findAll(room, date, page, limit) {
        const filtered = this.items.filter((item) => {
            if (room && item.room !== room)
                return false;
            if (date && item.date !== date)
                return false;
            return true;
        });
        const start = (page - 1) * limit;
        return {
            data: filtered.slice(start, start + limit),
            meta: {
                page,
                limit,
                total: filtered.length,
                totalPages: Math.ceil(filtered.length / limit),
            },
        };
    }
    search(keyword) {
        const k = keyword.toLowerCase();
        return this.items.filter((item) => item.bookedBy.toLowerCase().includes(k));
    }
    findOne(id) {
        const item = this.items.find((b) => b.id === id);
        if (!item) {
            throw new common_1.NotFoundException(`ไม่พบการจองรหัส ${id}`);
        }
        return item;
    }
    create(input) {
        const item = { id: this.nextId++, ...input };
        this.items.push(item);
        return item;
    }
    update(id, changes) {
        const item = this.findOne(id);
        Object.assign(item, changes);
        return item;
    }
    remove(id) {
        const item = this.findOne(id);
        this.items.splice(this.items.indexOf(item), 1);
    }
};
exports.BookingsService = BookingsService;
exports.BookingsService = BookingsService = __decorate([
    (0, common_1.Injectable)()
], BookingsService);
//# sourceMappingURL=bookings.service.js.map