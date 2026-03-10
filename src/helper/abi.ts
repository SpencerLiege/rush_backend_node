
export const eventAbi = [
  {
    type: "impl",
    name: "RushEventImpl",
    interface_name: "rush_cairo::interfaces::IRushEvents",
  },
  {
    type: "struct",
    name: "core::integer::u256",
    members: [
      { name: "low", type: "core::integer::u128" },
      { name: "high", type: "core::integer::u128" },
    ],
  },
  {
    type: "enum",
    name: "rush_cairo::types::EventResult",
    variants: [
      { name: "Home", type: "()" },
      { name: "Away", type: "()" },
      { name: "A", type: "()" },
      { name: "B", type: "()" },
      { name: "C", type: "()" },
      { name: "D", type: "()" },
    ],
  },
  {
    type: "struct",
    name: "core::byte_array::ByteArray",
    members: [
      { name: "data", type: "core::array::Array::<core::bytes_31::bytes31>" },
      { name: "pending_word", type: "core::felt252" },
      {
        name: "pending_word_len",
        type: "core::internal::bounded_int::BoundedInt::<0, 30>",
      },
    ],
  },
  {
    type: "enum",
    name: "core::bool",
    variants: [
      { name: "False", type: "()" },
      { name: "True", type: "()" },
    ],
  },
  {
    type: "enum",
    name: "core::option::Option::<rush_cairo::types::EventResult>",
    variants: [
      { name: "Some", type: "rush_cairo::types::EventResult" },
      { name: "None", type: "()" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::PredictionEvent",
    members: [
      { name: "event_id", type: "core::integer::u64" },
      { name: "name", type: "core::byte_array::ByteArray" },
      { name: "category", type: "core::byte_array::ByteArray" },
      { name: "binary", type: "core::bool" },
      { name: "start_time", type: "core::integer::u64" },
      { name: "end_time", type: "core::integer::u64" },
      { name: "started", type: "core::bool" },
      { name: "ended", type: "core::bool" },
      { name: "resolved", type: "core::bool" },
      { name: "archived", type: "core::bool" },
      { name: "total_pool", type: "core::integer::u256" },
      {
        name: "result",
        type: "core::option::Option::<rush_cairo::types::EventResult>",
      },
      { name: "yes_pool", type: "core::integer::u256" },
      { name: "no_pool", type: "core::integer::u256" },
      { name: "home_team", type: "core::byte_array::ByteArray" },
      { name: "away_team", type: "core::byte_array::ByteArray" },
      { name: "option_a", type: "core::byte_array::ByteArray" },
      { name: "option_b", type: "core::byte_array::ByteArray" },
      { name: "option_c", type: "core::byte_array::ByteArray" },
      { name: "option_d", type: "core::byte_array::ByteArray" },
      { name: "option_a_pool", type: "core::integer::u256" },
      { name: "option_b_pool", type: "core::integer::u256" },
      { name: "option_c_pool", type: "core::integer::u256" },
      { name: "option_d_pool", type: "core::integer::u256" },
      { name: "participants", type: "core::integer::u64" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::Bet",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "event_id", type: "core::integer::u64" },
      { name: "amount", type: "core::integer::u256" },
      { name: "pick", type: "rush_cairo::types::EventResult" },
      { name: "won", type: "core::bool" },
      { name: "reward", type: "core::integer::u256" },
      { name: "profit", type: "core::integer::u256" },
      { name: "refund", type: "core::bool" },
      { name: "claimed", type: "core::bool" },
    ],
  },
  {
    type: "interface",
    name: "rush_cairo::interfaces::IRushEvents",
    items: [
      {
        type: "function",
        name: "place_bet",
        inputs: [
          { name: "amount", type: "core::integer::u256" },
          { name: "event_id", type: "core::integer::u64" },
          { name: "pick", type: "rush_cairo::types::EventResult" },
        ],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "claim_reward",
        inputs: [{ name: "event_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "add_event",
        inputs: [
          { name: "name", type: "core::byte_array::ByteArray" },
          { name: "category", type: "core::byte_array::ByteArray" },
          { name: "binary", type: "core::bool" },
          { name: "home_team", type: "core::byte_array::ByteArray" },
          { name: "away_team", type: "core::byte_array::ByteArray" },
          { name: "start_time", type: "core::integer::u64" },
          { name: "end_time", type: "core::integer::u64" },
          { name: "option_a", type: "core::byte_array::ByteArray" },
          { name: "option_b", type: "core::byte_array::ByteArray" },
          { name: "option_c", type: "core::byte_array::ByteArray" },
          { name: "option_d", type: "core::byte_array::ByteArray" },
        ],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "start_event",
        inputs: [{ name: "event_id", type: "core::integer::u64" }],
        outputs: [{ type: "core::bool" }],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "end_event",
        inputs: [{ name: "event_id", type: "core::integer::u64" }],
        outputs: [{ type: "core::bool" }],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "resolve_event",
        inputs: [
          { name: "event_id", type: "core::integer::u64" },
          { name: "result", type: "rush_cairo::types::EventResult" },
        ],
        outputs: [{ type: "core::bool" }],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "archive_event",
        inputs: [{ name: "event_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "get_event",
        inputs: [{ name: "event_id", type: "core::integer::u64" }],
        outputs: [{ type: "rush_cairo::types::PredictionEvent" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_event_count",
        inputs: [],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_bet",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "event_id", type: "core::integer::u64" },
        ],
        outputs: [{ type: "rush_cairo::types::Bet" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_bet_count",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
        ],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_event_by_index",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "index", type: "core::integer::u64" },
        ],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
    ],
  },
  {
    type: "constructor",
    name: "constructor",
    inputs: [
      {
        name: "admin",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "treasury_fee", type: "core::integer::u256" },
      {
        name: "treasury_address",
        type: "core::starknet::contract_address::ContractAddress",
      },
      {
        name: "token",
        type: "core::starknet::contract_address::ContractAddress",
      },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::EventAdded",
    kind: "struct",
    members: [
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "name", type: "core::byte_array::ByteArray", kind: "data" },
      { name: "category", type: "core::byte_array::ByteArray", kind: "data" },
      { name: "start_time", type: "core::integer::u64", kind: "data" },
      { name: "end_time", type: "core::integer::u64", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::EventStarted",
    kind: "struct",
    members: [
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "name", type: "core::byte_array::ByteArray", kind: "data" },
      { name: "start_time", type: "core::integer::u64", kind: "data" },
      { name: "started", type: "core::bool", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::EventEnded",
    kind: "struct",
    members: [
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "name", type: "core::byte_array::ByteArray", kind: "data" },
      { name: "end_time", type: "core::integer::u64", kind: "data" },
      { name: "ended", type: "core::bool", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::EventResolved",
    kind: "struct",
    members: [
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "result", type: "rush_cairo::types::EventResult", kind: "data" },
      { name: "total_pool", type: "core::integer::u256", kind: "data" },
      { name: "participants", type: "core::integer::u64", kind: "data" },
      { name: "resolved", type: "core::bool", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::EventArchived",
    kind: "struct",
    members: [
      { name: "event_id", type: "core::integer::u64", kind: "data" },
      { name: "archived", type: "core::bool", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::BetPlaced",
    kind: "struct",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "key",
      },
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "pick", type: "rush_cairo::types::EventResult", kind: "data" },
      { name: "amount", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::RewardClaimed",
    kind: "struct",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "key",
      },
      { name: "event_id", type: "core::integer::u64", kind: "key" },
      { name: "amount", type: "core::integer::u256", kind: "data" },
      { name: "fee", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::contracts::events::RushEvents::Event",
    kind: "enum",
    variants: [
      {
        name: "EventAdded",
        type: "rush_cairo::events::EventAdded",
        kind: "nested",
      },
      {
        name: "EventStarted",
        type: "rush_cairo::events::EventStarted",
        kind: "nested",
      },
      {
        name: "EventEnded",
        type: "rush_cairo::events::EventEnded",
        kind: "nested",
      },
      {
        name: "EventResolved",
        type: "rush_cairo::events::EventResolved",
        kind: "nested",
      },
      {
        name: "EventArchived",
        type: "rush_cairo::events::EventArchived",
        kind: "nested",
      },
      {
        name: "BetPlaced",
        type: "rush_cairo::events::BetPlaced",
        kind: "nested",
      },
      {
        name: "RewardClaimed",
        type: "rush_cairo::events::RewardClaimed",
        kind: "nested",
      },
    ],
  },
] as const;

export const priceAbi = [
  {
    type: "impl",
    name: "RustPriceImpl",
    interface_name: "rush_cairo::interfaces::IRushPrice",
  },
  {
    type: "enum",
    name: "rush_cairo::types::Direction",
    variants: [
      { name: "Up", type: "()" },
      { name: "Down", type: "()" },
    ],
  },
  {
    type: "struct",
    name: "core::integer::u256",
    members: [
      { name: "low", type: "core::integer::u128" },
      { name: "high", type: "core::integer::u128" },
    ],
  },
  {
    type: "enum",
    name: "core::bool",
    variants: [
      { name: "False", type: "()" },
      { name: "True", type: "()" },
    ],
  },
  {
    type: "enum",
    name: "rush_cairo::types::RoundResult",
    variants: [
      { name: "Up", type: "()" },
      { name: "Down", type: "()" },
      { name: "Draw", type: "()" },
    ],
  },
  {
    type: "enum",
    name: "core::option::Option::<rush_cairo::types::RoundResult>",
    variants: [
      { name: "Some", type: "rush_cairo::types::RoundResult" },
      { name: "None", type: "()" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::PricePrediction",
    members: [
      { name: "id", type: "core::integer::u64" },
      { name: "bull_pool", type: "core::integer::u256" },
      { name: "bear_pool", type: "core::integer::u256" },
      { name: "total_pool", type: "core::integer::u256" },
      { name: "start_time", type: "core::integer::u64" },
      { name: "lock_time", type: "core::integer::u64" },
      { name: "end_time", type: "core::integer::u64" },
      { name: "start_price", type: "core::integer::u128" },
      { name: "lock_price", type: "core::integer::u128" },
      { name: "end_price", type: "core::integer::u128" },
      { name: "started", type: "core::bool" },
      { name: "locked", type: "core::bool" },
      { name: "ended", type: "core::bool" },
      { name: "executed", type: "core::bool" },
      {
        name: "result",
        type: "core::option::Option::<rush_cairo::types::RoundResult>",
      },
      { name: "participants", type: "core::integer::u64" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::Config",
    members: [
      {
        name: "admin",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "treasury_fee", type: "core::integer::u256" },
      {
        name: "treasury_address",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "id", type: "core::integer::u64" },
      {
        name: "token",
        type: "core::starknet::contract_address::ContractAddress",
      },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::PriceBet",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "id", type: "core::integer::u64" },
      { name: "amount", type: "core::integer::u256" },
      { name: "direction", type: "rush_cairo::types::Direction" },
      { name: "won", type: "core::bool" },
      { name: "reward", type: "core::integer::u256" },
      { name: "claimed", type: "core::bool" },
      { name: "profit", type: "core::integer::u256" },
      { name: "refund", type: "core::bool" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::Leaderboard",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "total_amount", type: "core::integer::u256" },
      { name: "total_won", type: "core::integer::u64" },
      { name: "total_lost", type: "core::integer::u64" },
      { name: "total_up", type: "core::integer::u64" },
      { name: "total_down", type: "core::integer::u64" },
      { name: "profit", type: "core::integer::u256" },
    ],
  },
  {
    type: "interface",
    name: "rush_cairo::interfaces::IRushPrice",
    items: [
      {
        type: "function",
        name: "place_bet",
        inputs: [
          { name: "round_id", type: "core::integer::u64" },
          { name: "direction", type: "rush_cairo::types::Direction" },
          { name: "amount", type: "core::integer::u256" },
        ],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "claim_reward",
        inputs: [{ name: "round_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "execute_round",
        inputs: [{ name: "price", type: "core::integer::u128" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "get_round",
        inputs: [{ name: "round_id", type: "core::integer::u64" }],
        outputs: [{ type: "rush_cairo::types::PricePrediction" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_config",
        inputs: [],
        outputs: [{ type: "rush_cairo::types::Config" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_next_round",
        inputs: [],
        outputs: [{ type: "rush_cairo::types::PricePrediction" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_live_round",
        inputs: [],
        outputs: [{ type: "rush_cairo::types::PricePrediction" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_ended_round",
        inputs: [],
        outputs: [{ type: "rush_cairo::types::PricePrediction" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_bet",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "round_id", type: "core::integer::u64" },
        ],
        outputs: [{ type: "rush_cairo::types::PriceBet" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_round_by_index",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "index", type: "core::integer::u64" },
        ],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_leaderboard",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
        ],
        outputs: [{ type: "rush_cairo::types::Leaderboard" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_players_count",
        inputs: [],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_player_by_index",
        inputs: [{ name: "index", type: "core::integer::u64" }],
        outputs: [
          { type: "core::starknet::contract_address::ContractAddress" },
        ],
        state_mutability: "view",
      },
    ],
  },
  {
    type: "constructor",
    name: "constructor",
    inputs: [
      {
        name: "admin",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "treasury_fee", type: "core::integer::u256" },
      {
        name: "treasury_address",
        type: "core::starknet::contract_address::ContractAddress",
      },
      {
        name: "token",
        type: "core::starknet::contract_address::ContractAddress",
      },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::RoundStarted",
    kind: "struct",
    members: [
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      { name: "start_time", type: "core::integer::u64", kind: "data" },
      { name: "start_price", type: "core::integer::u128", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::RoundLocked",
    kind: "struct",
    members: [
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      { name: "lock_time", type: "core::integer::u64", kind: "data" },
      { name: "lock_price", type: "core::integer::u128", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::RoundEnded",
    kind: "struct",
    members: [
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      { name: "end_time", type: "core::integer::u64", kind: "data" },
      { name: "end_price", type: "core::integer::u128", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::RoundExecuted",
    kind: "struct",
    members: [
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      { name: "start_price", type: "core::integer::u128", kind: "data" },
      { name: "lock_price", type: "core::integer::u128", kind: "data" },
      { name: "end_price", type: "core::integer::u128", kind: "data" },
      { name: "result", type: "rush_cairo::types::RoundResult", kind: "data" },
      { name: "participants", type: "core::integer::u64", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::PriceBetPlaced",
    kind: "struct",
    members: [
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "data",
      },
      { name: "amount", type: "core::integer::u256", kind: "data" },
      { name: "direction", type: "rush_cairo::types::Direction", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::PriceRewardClaimed",
    kind: "struct",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "key",
      },
      { name: "round_id", type: "core::integer::u64", kind: "key" },
      { name: "amount", type: "core::integer::u256", kind: "data" },
      { name: "fee", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::contracts::price::RushPrice::Event",
    kind: "enum",
    variants: [
      {
        name: "RoundStarted",
        type: "rush_cairo::events::RoundStarted",
        kind: "nested",
      },
      {
        name: "RoundLocked",
        type: "rush_cairo::events::RoundLocked",
        kind: "nested",
      },
      {
        name: "RoundEnded",
        type: "rush_cairo::events::RoundEnded",
        kind: "nested",
      },
      {
        name: "RoundExecuted",
        type: "rush_cairo::events::RoundExecuted",
        kind: "nested",
      },
      {
        name: "BetPlaced",
        type: "rush_cairo::events::PriceBetPlaced",
        kind: "nested",
      },
      {
        name: "RewardClaimed",
        type: "rush_cairo::events::PriceRewardClaimed",
        kind: "nested",
      },
    ],
  },
] as const;


export const questAbi = [
  {
    type: "impl",
    name: "RushQuestImpl",
    interface_name: "rush_cairo::interfaces::IRushQuest",
  },
  {
    type: "struct",
    name: "core::byte_array::ByteArray",
    members: [
      { name: "data", type: "core::array::Array::<core::bytes_31::bytes31>" },
      { name: "pending_word", type: "core::felt252" },
      {
        name: "pending_word_len",
        type: "core::internal::bounded_int::BoundedInt::<0, 30>",
      },
    ],
  },
  {
    type: "struct",
    name: "core::integer::u256",
    members: [
      { name: "low", type: "core::integer::u128" },
      { name: "high", type: "core::integer::u128" },
    ],
  },
  {
    type: "enum",
    name: "core::bool",
    variants: [
      { name: "False", type: "()" },
      { name: "True", type: "()" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::Quest",
    members: [
      { name: "id", type: "core::integer::u64" },
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "title", type: "core::byte_array::ByteArray" },
      { name: "entry_fee", type: "core::integer::u256" },
      { name: "stake", type: "core::integer::u256" },
      { name: "participants", type: "core::integer::u64" },
      { name: "started", type: "core::bool" },
      { name: "ended", type: "core::bool" },
    ],
  },
  {
    type: "struct",
    name: "rush_cairo::types::UserGame",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "quest_id", type: "core::integer::u64" },
      { name: "claimed", type: "core::bool" },
      { name: "amount_claimed", type: "core::integer::u256" },
    ],
  },
  {
    type: "interface",
    name: "rush_cairo::interfaces::IRushQuest",
    items: [
      {
        type: "function",
        name: "create_quest",
        inputs: [
          { name: "name", type: "core::byte_array::ByteArray" },
          { name: "entry_fee", type: "core::integer::u256" },
          { name: "stake", type: "core::integer::u256" },
        ],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "start_quest",
        inputs: [{ name: "quest_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "end_quest",
        inputs: [{ name: "quest_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "join_quest",
        inputs: [{ name: "quest_id", type: "core::integer::u64" }],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "claim_reward",
        inputs: [
          { name: "quest_id", type: "core::integer::u64" },
          { name: "amount", type: "core::integer::u256" },
        ],
        outputs: [],
        state_mutability: "external",
      },
      {
        type: "function",
        name: "get_quest",
        inputs: [{ name: "quest_id", type: "core::integer::u64" }],
        outputs: [{ type: "rush_cairo::types::Quest" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_quest_count",
        inputs: [],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_quest",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "quest_id", type: "core::integer::u64" },
        ],
        outputs: [{ type: "rush_cairo::types::Quest" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_quest_count",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
        ],
        outputs: [{ type: "core::integer::u64" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_quest_id",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "index", type: "core::integer::u64" },
        ],
        outputs: [{ type: "(core::integer::u64, core::integer::u64)" }],
        state_mutability: "view",
      },
      {
        type: "function",
        name: "get_user_game",
        inputs: [
          {
            name: "user",
            type: "core::starknet::contract_address::ContractAddress",
          },
          { name: "quest_id", type: "core::integer::u64" },
        ],
        outputs: [{ type: "rush_cairo::types::UserGame" }],
        state_mutability: "view",
      },
    ],
  },
  {
    type: "constructor",
    name: "constructor",
    inputs: [
      {
        name: "admin",
        type: "core::starknet::contract_address::ContractAddress",
      },
      { name: "treasury_fee", type: "core::integer::u256" },
      {
        name: "treasury_address",
        type: "core::starknet::contract_address::ContractAddress",
      },
      {
        name: "token",
        type: "core::starknet::contract_address::ContractAddress",
      },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::QuestCreated",
    kind: "struct",
    members: [
      { name: "quest_id", type: "core::integer::u64", kind: "key" },
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "data",
      },
      { name: "title", type: "core::byte_array::ByteArray", kind: "data" },
      { name: "entry_fee", type: "core::integer::u256", kind: "data" },
      { name: "stake", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::QuestStarted",
    kind: "struct",
    members: [
      { name: "quest_id", type: "core::integer::u64", kind: "key" },
      { name: "started", type: "core::bool", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::QuestEnded",
    kind: "struct",
    members: [
      { name: "quest_id", type: "core::integer::u64", kind: "key" },
      { name: "ended", type: "core::bool", kind: "data" },
      { name: "participants", type: "core::integer::u64", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::QuestJoined",
    kind: "struct",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "key",
      },
      { name: "quest_id", type: "core::integer::u64", kind: "key" },
      { name: "fee_paid", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::events::QuestRewardClaimed",
    kind: "struct",
    members: [
      {
        name: "user",
        type: "core::starknet::contract_address::ContractAddress",
        kind: "key",
      },
      { name: "quest_id", type: "core::integer::u64", kind: "key" },
      { name: "amount", type: "core::integer::u256", kind: "data" },
    ],
  },
  {
    type: "event",
    name: "rush_cairo::contracts::quest::RushQuest::Event",
    kind: "enum",
    variants: [
      {
        name: "QuestCreated",
        type: "rush_cairo::events::QuestCreated",
        kind: "nested",
      },
      {
        name: "QuestStarted",
        type: "rush_cairo::events::QuestStarted",
        kind: "nested",
      },
      {
        name: "QuestEnded",
        type: "rush_cairo::events::QuestEnded",
        kind: "nested",
      },
      {
        name: "QuestJoined",
        type: "rush_cairo::events::QuestJoined",
        kind: "nested",
      },
      {
        name: "QuestRewardClaimed",
        type: "rush_cairo::events::QuestRewardClaimed",
        kind: "nested",
      },
    ],
  },
] as const;

export const erc20Abi = [
  {
    name: "approve",
    type: "function",
    inputs: [
      { name: "spender", type: "core::starknet::contract_address::ContractAddress" },
      { name: "amount", type: "core::integer::u256" }
    ],
    outputs: [
      { type: "core::bool" }
    ],
    state_mutability: "external"
  },
  {
    name: "balance_of",
    type: "function",
    inputs: [
      { name: "account", type: "core::starknet::contract_address::ContractAddress" }
    ],
    outputs: [
      { type: "core::integer::u256" }
    ],
    state_mutability: "view"
  },
  {
    name: "allowance",
    type: "function",
    inputs: [
      { name: "owner", type: "core::starknet::contract_address::ContractAddress" },
      { name: "spender", type: "core::starknet::contract_address::ContractAddress" }
    ],
    outputs: [
      { type: "core::integer::u256" }
    ],
    state_mutability: "view"
  }
] as const;
