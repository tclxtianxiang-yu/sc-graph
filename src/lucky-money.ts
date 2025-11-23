import {
  LuckyMoneyCreated as LuckyMoneyCreatedEvent,
  LuckyMoneyDistributed as LuckyMoneyDistributedEvent,
  OwnerInitialized as OwnerInitializedEvent
} from "../generated/LuckyMoney/LuckyMoney"
import {
  LuckyMoneyCreated,
  LuckyMoneyDistributed,
  OwnerInitialized
} from "../generated/schema"

export function handleLuckyMoneyCreated(event: LuckyMoneyCreatedEvent): void {
  let entity = new LuckyMoneyCreated(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.num = event.params.num
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleLuckyMoneyDistributed(
  event: LuckyMoneyDistributedEvent
): void {
  let entity = new LuckyMoneyDistributed(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.to = event.params.to
  entity.amount = event.params.amount

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleOwnerInitialized(event: OwnerInitializedEvent): void {
  let entity = new OwnerInitialized(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.owner = event.params.owner

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
