import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll
} from "matchstick-as/assembly/index"
import { BigInt, Address } from "@graphprotocol/graph-ts"
import { LuckyMoneyCreated } from "../generated/schema"
import { LuckyMoneyCreated as LuckyMoneyCreatedEvent } from "../generated/LuckyMoney/LuckyMoney"
import { handleLuckyMoneyCreated } from "../src/lucky-money"
import { createLuckyMoneyCreatedEvent } from "./lucky-money-utils"

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#tests-structure

describe("Describe entity assertions", () => {
  beforeAll(() => {
    let num = BigInt.fromI32(234)
    let amount = BigInt.fromI32(234)
    let newLuckyMoneyCreatedEvent = createLuckyMoneyCreatedEvent(num, amount)
    handleLuckyMoneyCreated(newLuckyMoneyCreatedEvent)
  })

  afterAll(() => {
    clearStore()
  })

  // For more test scenarios, see:
  // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#write-a-unit-test

  test("LuckyMoneyCreated created and stored", () => {
    assert.entityCount("LuckyMoneyCreated", 1)

    // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
    assert.fieldEquals(
      "LuckyMoneyCreated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "num",
      "234"
    )
    assert.fieldEquals(
      "LuckyMoneyCreated",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "amount",
      "234"
    )

    // More assert options:
    // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#asserts
  })
})
