import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';
import { loadItems } from './scheduleService';
import { ScheduleItems } from './scheduleTypes';

type ScheduleContextType = {
    items: ScheduleItems,
    isLoading: boolean,
}

/**TODO: extract, name this type, use here and AuthContext */
type ScheduleProviderProps = {
    children: ReactNode
}


const ScheduleContext = createContext<ScheduleContextType | null>(null)

const initialItems: ScheduleItems = {}

export function ScheduleProvider ({ children}: ScheduleProviderProps) {
    const [ isLoading, setIsLoading ] = useState<boolean>(true)
    const [ items, setItems ] = useState<ScheduleItems>(initialItems)

    useEffect(() => {
        async function init() {
            try {
                const storedItems = await loadItems()
                setItems(storedItems)
            }
            catch (exception) {
                setItems(initialItems)
            }
            finally {
                setIsLoading(false)
            }
        }
        init()
    }, [])

      return (
    <ScheduleContext.Provider
      value={{
        items,
        isLoading,
       }}>
      {children}
    </ScheduleContext.Provider>
  )
}


 export function useSchedule () {
    const context = useContext(ScheduleContext)

    if (context == null) {
        throw new Error('useSchedule must be used in an ScheduleProvider')
    }

    return context
 }