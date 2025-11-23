import { newMockEvent } from "matchstick-as"
import { ethereum, BigInt, Address } from "@graphprotocol/graph-ts"
import {
  LuckyMoneyCreated,
  LuckyMoneyDistributed,
  OwnerInitialized
} from "../generated/LuckyMoney/LuckyMoney"

export function createLuckyMoneyCreatedEvent(
  num: BigInt,
  amount: BigInt
): LuckyMoneyCreated {
  let luckyMoneyCreatedEvent = changetype<LuckyMoneyCreated>(newMockEvent())

  luckyMoneyCreatedEvent.parameters = new Array()

  luckyMoneyCreatedEvent.parameters.push(
    new ethereum.EventParam("num", ethereum.Value.fromUnsignedBigInt(num))
  )
  luckyMoneyCreatedEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return luckyMoneyCreatedEvent
}

export function createLuckyMoneyDistributedEvent(
  to: Address,
  amount: BigInt
): LuckyMoneyDistributed {
  let luckyMoneyDistributedEvent =
    changetype<LuckyMoneyDistributed>(newMockEvent())

  luckyMoneyDistributedEvent.parameters = new Array()

  luckyMoneyDistributedEvent.parameters.push(
    new ethereum.EventParam("to", ethereum.Value.fromAddress(to))
  )
  luckyMoneyDistributedEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return luckyMoneyDistributedEvent
}

export function createOwnerInitializedEvent(owner: Address): OwnerInitialized {
  let ownerInitializedEvent = changetype<OwnerInitialized>(newMockEvent())

  ownerInitializedEvent.parameters = new Array()

  ownerInitializedEvent.parameters.push(
    new ethereum.EventParam("owner", ethereum.Value.fromAddress(owner))
  )

  return ownerInitializedEvent
}
