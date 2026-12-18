import { type ScheduleItems, makeScheduled } from './scheduleTypes'

import { delay } from '@/utils'

export async function loadItems(): Promise<ScheduleItems> {
    await delay(500)
    const d = new Date()
    return {
        '01': makeScheduled('01', new Date(d), 'Winnie', '+33600000000', '33 rue des acacias, Anywhere'),
        '02': makeScheduled('02', new Date(d.valueOf() + 5000000), 'PanPan', '+33500000000', '1 rue des solitaires, Out of this World'),
        '03': makeScheduled('03', new Date(d.valueOf() + 55000000), 'Princesse Pomme de Terre', '+330123456780', '3, rue bidule, Machin-les-Trucs'),
        '04': makeScheduled('04', new Date(d.valueOf() + 60000000), 'Mister Mystère', '+33123456780', 'Numero N rue R, Le Brouillard'),
        '05': makeScheduled('05', new Date(d.valueOf() + 70000000), 'Hiyam B', '+33234567890', '9 Avenue des Palourdes 12345 Baghdad-sur-Seine'),
        '06': makeScheduled('06', new Date(d.valueOf() + 75000000), 'Cthulhu', '+33312345690', 'Pays des Rêves, Fosse Des Cauchemards, Etretat'),
    }
}


export async function storeItem(token: string) {
    await delay(500)
}