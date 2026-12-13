declare module 'waitlist-kit' {
  export interface WaitlistConfig {
    key: string
  }

  export interface WaitlistJoinResult {
    position: number
    alreadyJoined: boolean
  }

  export class Waitlist {
    constructor(config: WaitlistConfig)
    join(email: string): Promise<WaitlistJoinResult>
  }
}
