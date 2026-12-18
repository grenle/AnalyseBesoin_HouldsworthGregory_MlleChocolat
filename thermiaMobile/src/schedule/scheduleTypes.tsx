export type BaseScheduleItem = {
    id: string
    start: Date
    clientName: string
    clientPhone: string
    address: string
};


/*TODO: evaluate extracting inspection / missing-parts */
type ActiveScheduleItem = BaseScheduleItem & (
    | { status: 'scheduled' }
    | { status: 'en-route'; departedAt: Date }
    | { status: 'diagnostic'; arrivedAt: Date }
    | { 
      status: 'inspection'; 
      arrivedAt: Date; 
      beforePhotoUri: string; // Guaranteed to exist once we move past diagnostic!
    }
    | { 
      status: 'missing-parts'
      partsLocation: 'at-depot'
      pausedAt: Date
      requiredParts: string[]
    })


type TerminalScheduleItem = BaseScheduleItem & { stop: Date } & (
    | {
        status: 'sign-off'
        beforePhotoUri: string
        afterPhotoUri: string
        signatureUri: string
    }
    | { status: 'no-show'; waitDurationMinutes: number }
    | { status: 'cancelled'; reason?: string }
    | { 
        status: 'missing-parts'
        partLocation: 'needs-order'
        requiredParts: string[]
    }
)


export function makeScheduled (id: string, start: Date, clientName: string, clientPhone: string, address: string) : ScheduleItem {
    return {
        status: 'scheduled',
        id: id,
        start,
        clientName,
        clientPhone: clientPhone,
        address,
    }
}


export type ScheduleItem = ActiveScheduleItem | TerminalScheduleItem
export type ScheduleItems = Record<string, ScheduleItem>

export type Status = ScheduleItem['status']