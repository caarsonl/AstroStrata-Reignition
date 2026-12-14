// =============================================================================
// ASTROSTRATA: REIGNITION — COMPLETE ZERO-DEPENDENCY ENGINE (PART 1 / 5)
// Core Constants, Comprehensive Geolith Registry (0-84), Planetary Matrix,
// Character Classes, Full Item Catalog & Balanced Crafting Recipes
// =============================================================================

const VERSION_STRING = "v0.6.0-reignited";
const SCREEN_WIDTH = 1280;
const SCREEN_HEIGHT = 720;
const TILE_SIZE = 32;
const WORLD_WIDTH = 110;
const WORLD_HEIGHT = 160;
const FPS = 60;
const SAVES_INDEX_KEY = "astrostrata_sectors_index_v3";
const SECTOR_DATA_PREFIX = "astrostrata_sector_data_";

const LIGHT_SCALE = 4;
const LIGHT_W = Math.floor(SCREEN_WIDTH / LIGHT_SCALE);
const LIGHT_H = Math.floor(SCREEN_HEIGHT / LIGHT_SCALE);

// Master Color Palette
const COLOR_BLACK = "#0a0a0f";
const COLOR_WHITE = "#f5f5fa";
const COLOR_GOLD = "#ffd700";
const COLOR_CYAN = "#5adcff";
const COLOR_EXP = "#78e650";
const COLOR_HP = "#eb3c3c";
const COLOR_HEAT = "#ff5f1e";
const COLOR_PRESSURE = "#b450f0";
const COLOR_BG_DARK = "#10121a";

// Strata Depth Boundaries (Tile Grid Y Coordinates)
const CRUST_SURFACE = 28;
const CRUST_BOTTOM = 54;
const UPPER_MANTLE_BOTTOM = 85;
const LOWER_MANTLE_BOTTOM = 115;
const OUTER_CORE_BOTTOM = 140;
const INNER_CORE_BOTTOM = WORLD_HEIGHT;

// =============================================================================
// TILE & BLOCK IDENTIFIERS (0 - 84)
// =============================================================================
const AIR = 0;
const DIRT = 1;
const GRASS = 2;
const STONE = 3;
const COAL_ORE = 4;
const IRON_ORE = 5;
const GOLD_ORE = 6;
const WOOD = 7;
const LEAVES = 8;
const PLANKS = 9;
const TORCH = 10;
const WORKBENCH = 11;
const PERIDOTITE = 12;
const BASALT = 13;
const OBSIDIAN = 14;
const MAGMA_STONE = 15;
const MOLTEN_CORE = 16;
const INNER_CORE_METAL = 17;
const CORE_CRYSTAL = 18;
const LAVA = 19;
const FURNACE = 20;
const STONE_BRICKS = 21;
const BASALT_BRICKS = 22;
const GLASS = 23;
const LANTERN = 24;
const BOOKSHELF = 25;
const IRON_BARS = 26;
const DIAMOND_ORE = 27;

const LAUNCHPAD = 28;
const ASSEMBLER = 29;
const PARTICLE_COLLIDER = 30;

// Extraterrestrial Substrates & Ores (31 - 60)
const MOON_REGOLITH = 31;
const HELIUM3_ORE = 32;
const MARTIAN_SOIL = 33;
const TITANIUM_ORE = 34;
const VENUS_ACID_STONE = 35;
const SULFUR_ORE = 36;
const SOLAR_BASALT = 37;
const CINNABAR_ORE = 38;
const EUROPA_ICE = 39;
const LITHIUM_BRINE_ORE = 40;
const TITAN_METHANE_CRUST = 41;
const HYDROCARBON_ORE = 42;
const IO_BRIMSTONE = 43;
const PYROCLASTIC_ORE = 44;
const ENCELADUS_CRUST = 45;
const DEUTERIUM_ORE = 46;
const CERES_MATRIX = 47;
const PALLADIUM_ORE = 48;
const TRITON_NITROGEN_ICE = 49;
const NEODYMIUM_ORE = 50;
const PLUTO_THOLIN_STONE = 51;
const DARK_MATTER_ORE = 52;
const SEDNA_OORT_SLATE = 53;
const TACHYON_ORE = 54;
const PROXIMA_STELLAR_STONE = 55;
const ANTIMATTER_ORE = 56;
const GLIESE_CHRONO_ROCK = 57;
const CHRONOS_ORE = 58;
const OMEGA_SINGULARITY_MATRIX = 59;
const SINGULARITY_ORE = 60;

// Architectural & Structural Blocks (61 - 68)
const STONE_PILLAR = 61;
const MARBLE_BLOCK = 62;
const NEON_LAMP = 63;
const TECH_PLATING = 64;
const WOOD_TABLE = 65;
const WOOD_CHAIR = 66;
const CRYSTAL_GLASS = 67;
const CHEST = 68;

// Expanded Ores & Luminescent Veins (69 - 73)
const COBALT_ORE = 69;
const URANIUM_ORE = 70;
const AMETHYST_CLUSTER = 71;
const AETHERIUM_ORE = 72;
const BIOLUME_MOSS = 73;

// Expanded Sci-Fi & Base Architecture Blocks (74 - 84)
const COPPER_PLATING = 74;
const HOLO_TERMINAL = 75;
const RUNIC_OBELISK = 76;
const BIO_GLASS = 77;
const PLASMA_SCONCE = 78;
const GILDED_MARBLE = 79;
const STEEL_GRATE = 80;
const CRYO_TUBE = 81;
const VOID_BRICKS = 82;
const LASER_BARRIER = 83;
const CHISELED_BASALT = 84;

const TIER_NAMES = {
  0: "Hand / Any",
  1: "Wood Tier",
  2: "Stone Tier",
  3: "Iron Tier",
  4: "Diamond/Obsidian Tier",
  5: "Core Tech / Cosmic Tier"
};

const NON_SOLID_TILES = new Set([
  AIR, LEAVES, TORCH, LAVA, LANTERN, NEON_LAMP,
  WOOD_TABLE, WOOD_CHAIR, PLASMA_SCONCE, LASER_BARRIER
]);

function isTileSolid(t) {
  return !NON_SOLID_TILES.has(t);
}

// =============================================================================
// COMPREHENSIVE BLOCK DATABASE (ALL 85 BLOCKS REGISTERED)
// =============================================================================
const BLOCK_DATA = {
  [AIR]: { name: "Air", hardness: 0, mohs: 0, color: "#000000", drop: null, req_tier: 0, req_tool: "Any", desc: "Atmospheric vacuum." },
  [CHEST]: { name: "Loot Cache", hardness: 1.2, mohs: 2.5, color: "#a56e2d", drop: CHEST, req_tier: 0, req_tool: "Axe", desc: "Subterranean cache with survival supplies." },
  [DIRT]: { name: "Dirt", hardness: 0.7, mohs: 1.5, color: "#734b2d", drop: DIRT, req_tier: 0, req_tool: "Shovel", desc: "Soft organic topsoil." },
  [GRASS]: { name: "Grass Block", hardness: 0.7, mohs: 1.5, color: "#4b9128", drop: DIRT, req_tier: 0, req_tool: "Shovel", desc: "Root-bound surface humus layer." },
  [STONE]: { name: "Crust Stone", hardness: 1.8, mohs: 5.5, color: "#787880", drop: STONE, req_tier: 1, req_tool: "Pickaxe", desc: "Brittle continental granitic bedrock." },
  [COAL_ORE]: { name: "Coal Ore", hardness: 2.0, mohs: 3.0, color: "#28282d", drop: "Coal", req_tier: 1, req_tool: "Pickaxe", desc: "Compressed carbon fuel matrix.", xp: 12 },
  [IRON_ORE]: { name: "Iron Ore", hardness: 2.6, mohs: 5.5, color: "#b98769", drop: "Iron Ore", req_tier: 2, req_tool: "Pickaxe", desc: "Dense banded iron formation.", xp: 20 },
  [GOLD_ORE]: { name: "Gold Ore", hardness: 3.2, mohs: 4.5, color: "#e6c328", drop: "Gold Ore", req_tier: 3, req_tool: "Pickaxe", desc: "Heavy auriferous quartz vein.", xp: 35 },
  [DIAMOND_ORE]: { name: "Diamond Ore", hardness: 4.5, mohs: 10.0, color: "#50e1ff", drop: "Diamond", req_tier: 3, req_tool: "Pickaxe", desc: "Kimberlite diamond crystallization.", xp: 80 },
  [WOOD]: { name: "Wood Log", hardness: 1.2, mohs: 2.5, color: "#825532", drop: WOOD, req_tier: 0, req_tool: "Axe", desc: "Combustible timber log." },
  [LEAVES]: { name: "Leaves", hardness: 0.25, mohs: 1.0, color: "#289632", drop: null, req_tier: 0, req_tool: "Any", desc: "Soft solar-capture canopy." },
  [PLANKS]: { name: "Wood Planks", hardness: 1.0, mohs: 2.5, color: "#af7d46", drop: PLANKS, req_tier: 0, req_tool: "Axe", desc: "Processed building lumber." },
  [TORCH]: { name: "Torch", hardness: 0.1, mohs: 1.0, color: "#ffb428", drop: TORCH, req_tier: 0, req_tool: "Any", desc: "Illuminates dark caverns.", light: 140 },
  [WORKBENCH]: { name: "Workbench", hardness: 1.4, mohs: 2.5, color: "#966437", drop: WORKBENCH, req_tier: 0, req_tool: "Axe", desc: "Workshop station for tools & gear." },
  [FURNACE]: { name: "Stone Furnace", hardness: 2.0, mohs: 5.5, color: "#64646e", drop: FURNACE, req_tier: 2, req_tool: "Pickaxe", desc: "Thermal forge station for smelting ingots.", light: 110 },
  [STONE_BRICKS]: { name: "Stone Bricks", hardness: 2.0, mohs: 5.5, color: "#828287", drop: STONE_BRICKS, req_tier: 1, req_tool: "Pickaxe", desc: "Chiseled load-bearing masonry." },
  [BASALT_BRICKS]: { name: "Basalt Bricks", hardness: 3.5, mohs: 6.5, color: "#32323c", drop: BASALT_BRICKS, req_tier: 3, req_tool: "Pickaxe", desc: "Sintered volcanic paving stones." },
  [GLASS]: { name: "Glass Block", hardness: 0.4, mohs: 5.5, color: "#afe1f0", drop: null, req_tier: 0, req_tool: "Any", desc: "Transparent fused silica window." },
  [LANTERN]: { name: "Hanging Lantern", hardness: 0.5, mohs: 5.0, color: "#ffcd4b", drop: LANTERN, req_tier: 3, req_tool: "Pickaxe", desc: "Forged iron illuminating armature.", light: 160 },
  [BOOKSHELF]: { name: "Oak Bookshelf", hardness: 1.2, mohs: 2.5, color: "#8c5a37", drop: BOOKSHELF, req_tier: 0, req_tool: "Axe", desc: "Timber casing with research tomes." },
  [IRON_BARS]: { name: "Iron Bars", hardness: 2.4, mohs: 5.5, color: "#aaafbe", drop: IRON_BARS, req_tier: 2, req_tool: "Pickaxe", desc: "Ductile forged security lattice." },
  [PERIDOTITE]: { name: "Peridotite", hardness: 3.2, mohs: 6.5, color: "#415f3c", drop: PERIDOTITE, req_tier: 3, req_tool: "Pickaxe", desc: "Dense coarse Upper Mantle rock.", xp: 25 },
  [BASALT]: { name: "Dense Basalt", hardness: 3.8, mohs: 6.0, color: "#2d2d37", drop: BASALT, req_tier: 3, req_tool: "Pickaxe", desc: "Aphanitic mafic volcanic rock.", xp: 30 },
  [OBSIDIAN]: { name: "Mantle Obsidian", hardness: 5.0, mohs: 6.0, color: "#1c1428", drop: "Obsidian", req_tier: 4, req_tool: "Pickaxe", desc: "Conchoidal volcanic glass.", xp: 60 },
  [MAGMA_STONE]: { name: "Magma Stone", hardness: 4.2, mohs: 7.0, color: "#9b3719", drop: MAGMA_STONE, req_tier: 4, req_tool: "Pickaxe", desc: "Superheated Lower Mantle block.", xp: 45, light: 70 },
  [MOLTEN_CORE]: { name: "Molten Iron Slag", hardness: 5.5, mohs: 7.5, color: "#eb6914", drop: "Core Metal", req_tier: 5, req_tool: "Drill", desc: "Superpressured molten iron-nickel.", xp: 80, light: 120 },
  [INNER_CORE_METAL]: { name: "Solid Core Alloy", hardness: 6.5, mohs: 8.5, color: "#e1e1f5", drop: "Core Metal", req_tier: 5, req_tool: "Drill", desc: "Crystalline iron-nickel under 330 GPa.", xp: 140, light: 80 },
  [CORE_CRYSTAL]: { name: "Inner Core Shard", hardness: 8.0, mohs: 9.5, color: "#fff096", drop: "Core Shard", req_tier: 5, req_tool: "Drill", desc: "Harmonic energy crystal from Earth's core.", xp: 250, light: 150 },
  [LAVA]: { name: "Liquid Lava", hardness: 999, mohs: 0.0, color: "#ff550a", drop: null, req_tier: 0, req_tool: "Bucket", desc: "Viscous molten silicate melt.", light: 145, liquid: true },

  [LAUNCHPAD]: { name: "Aerospace Launchpad", hardness: 3.2, mohs: 6.5, color: "#4b5064", drop: LAUNCHPAD, req_tier: 3, req_tool: "Pickaxe", desc: "Station for assembling & launching rockets.", light: 100 },
  [ASSEMBLER]: { name: "Circuit Assembler", hardness: 2.5, mohs: 5.5, color: "#237387", drop: ASSEMBLER, req_tier: 2, req_tool: "Pickaxe", desc: "Precision fabricator for electronics." },
  [PARTICLE_COLLIDER]: { name: "Particle Collider", hardness: 4.5, mohs: 7.5, color: "#9632d2", drop: PARTICLE_COLLIDER, req_tier: 4, req_tool: "Pickaxe", desc: "Synchrotron for advanced synthesis.", light: 130 },

  [MOON_REGOLITH]: { name: "Lunar Regolith", hardness: 1.4, mohs: 4.0, color: "#9a9aa6", drop: MOON_REGOLITH, req_tier: 1, req_tool: "Pickaxe", desc: "Fine meteoritic lunar dust." },
  [HELIUM3_ORE]: { name: "Helium-3 Ore", hardness: 2.8, mohs: 5.5, color: "#70d6ff", drop: "Helium-3", req_tier: 2, req_tool: "Pickaxe", desc: "Regolith saturated with fusion isotopes.", xp: 45 },
  [MARTIAN_SOIL]: { name: "Martian Soil", hardness: 1.6, mohs: 4.5, color: "#c2593f", drop: MARTIAN_SOIL, req_tier: 1, req_tool: "Pickaxe", desc: "Iron-oxide rich planetary regolith." },
  [TITANIUM_ORE]: { name: "Titanium Ore", hardness: 3.4, mohs: 6.0, color: "#b8cce0", drop: "Titanium Ore", req_tier: 3, req_tool: "Pickaxe", desc: "Aerospace-grade rutile vein.", xp: 60 },
  [VENUS_ACID_STONE]: { name: "Venusian Acid Stone", hardness: 2.4, mohs: 5.5, color: "#9e9444", drop: VENUS_ACID_STONE, req_tier: 2, req_tool: "Pickaxe", desc: "Sulfuric-etched volcanic rock." },
  [SULFUR_ORE]: { name: "Sulfur Ore", hardness: 3.6, mohs: 6.0, color: "#f5e027", drop: "Sulfur", req_tier: 3, req_tool: "Pickaxe", desc: "Bright crystalline brimstone deposit.", xp: 75 },
  [SOLAR_BASALT]: { name: "Solar Basalt", hardness: 3.0, mohs: 6.0, color: "#3d3142", drop: SOLAR_BASALT, req_tier: 3, req_tool: "Pickaxe", desc: "Radiation-baked Hermian crust." },
  [CINNABAR_ORE]: { name: "Cinnabar Ore", hardness: 4.2, mohs: 6.5, color: "#ff3b56", drop: "Cinnabar", req_tier: 4, req_tool: "Pickaxe", desc: "Thermal mercury-sulfide crystal.", xp: 95 },
  [EUROPA_ICE]: { name: "Europan Glacial Ice", hardness: 2.2, mohs: 5.0, color: "#8ccfff", drop: EUROPA_ICE, req_tier: 2, req_tool: "Pickaxe", desc: "Cryogenic high-density water ice." },
  [LITHIUM_BRINE_ORE]: { name: "Lithium Brine Ore", hardness: 4.4, mohs: 6.5, color: "#d8f0ff", drop: "Lithium Brine", req_tier: 4, req_tool: "Pickaxe", desc: "Frozen alkali battery salt pocket.", xp: 110 },
  [TITAN_METHANE_CRUST]: { name: "Methane Crust", hardness: 2.8, mohs: 5.5, color: "#9c7a38", drop: TITAN_METHANE_CRUST, req_tier: 3, req_tool: "Pickaxe", desc: "Solidified waxy hydrocarbon sediment." },
  [HYDROCARBON_ORE]: { name: "Hydrocarbon Ore", hardness: 4.6, mohs: 7.0, color: "#ffae36", drop: "Hydrocarbon", req_tier: 4, req_tool: "Pickaxe", desc: "Polymerized organic fuel vein.", xp: 130 },
  [IO_BRIMSTONE]: { name: "Ionian Brimstone", hardness: 3.5, mohs: 6.5, color: "#a84419", drop: IO_BRIMSTONE, req_tier: 3, req_tool: "Pickaxe", desc: "Tidal-heated volcanic silicate." },
  [PYROCLASTIC_ORE]: { name: "Pyroclastic Ore", hardness: 5.0, mohs: 7.5, color: "#ff621f", drop: "Pyroclastic Ore", req_tier: 4, req_tool: "Pickaxe", desc: "Incandescent geothermal core mineral.", xp: 155, light: 90 },
  [ENCELADUS_CRUST]: { name: "Enceladan Ice", hardness: 3.2, mohs: 6.0, color: "#6899bd", drop: ENCELADUS_CRUST, req_tier: 3, req_tool: "Pickaxe", desc: "Plume-compacted cryo-silicate." },
  [DEUTERIUM_ORE]: { name: "Deuterium Ore", hardness: 5.4, mohs: 7.5, color: "#4ff0ff", drop: "Deuterium", req_tier: 4, req_tool: "Pickaxe", desc: "Heavy hydrogen fusion lattice.", xp: 180, light: 80 },
  [CERES_MATRIX]: { name: "Cerean Regolith", hardness: 3.8, mohs: 6.5, color: "#545663", drop: CERES_MATRIX, req_tier: 4, req_tool: "Pickaxe", desc: "Carbonaceous chondrite asteroid matrix." },
  [PALLADIUM_ORE]: { name: "Palladium Ore", hardness: 5.8, mohs: 8.0, color: "#e3d6f5", drop: "Palladium", req_tier: 5, req_tool: "Drill", desc: "Platinum-group catalytic metal.", xp: 210 },
  [TRITON_NITROGEN_ICE]: { name: "Nitrogen Ice", hardness: 4.0, mohs: 7.0, color: "#3b6285", drop: TRITON_NITROGEN_ICE, req_tier: 4, req_tool: "Pickaxe", desc: "Super-cooled solid nitrogen sheet." },
  [NEODYMIUM_ORE]: { name: "Neodymium Ore", hardness: 6.2, mohs: 8.0, color: "#c264ff", drop: "Neodymium", req_tier: 5, req_tool: "Drill", desc: "Ferromagnetic rare-earth crystal.", xp: 240, light: 90 },
  [PLUTO_THOLIN_STONE]: { name: "Tholin Stone", hardness: 4.5, mohs: 7.5, color: "#4d2f4a", drop: PLUTO_THOLIN_STONE, req_tier: 4, req_tool: "Pickaxe", desc: "UV-irradiated Kuiper bedrock." },
  [DARK_MATTER_ORE]: { name: "Dark Matter Ore", hardness: 6.8, mohs: 8.5, color: "#8c3bff", drop: "Dark Matter", req_tier: 5, req_tool: "Drill", desc: "Baryonic lattice trapping WIMPs.", xp: 290, light: 110 },
  [SEDNA_OORT_SLATE]: { name: "Oort Slate", hardness: 4.8, mohs: 7.5, color: "#5c1f38", drop: SEDNA_OORT_SLATE, req_tier: 4, req_tool: "Pickaxe", desc: "Deep-space crimson sedimentary rock." },
  [TACHYON_ORE]: { name: "Tachyon Ore", hardness: 7.2, mohs: 9.0, color: "#00ffcc", drop: "Tachyon Shard", req_tier: 5, req_tool: "Drill", desc: "Cherenkov-glowing superluminal vein.", xp: 340, light: 130 },
  [PROXIMA_STELLAR_STONE]: { name: "Stellar Stone", hardness: 5.2, mohs: 8.0, color: "#7d2429", drop: PROXIMA_STELLAR_STONE, req_tier: 5, req_tool: "Drill", desc: "Flare-scorched exoplanetary crust." },
  [ANTIMATTER_ORE]: { name: "Antimatter Geode", hardness: 7.8, mohs: 9.2, color: "#ff2e93", drop: "Antimatter", req_tier: 5, req_tool: "Drill", desc: "Suspended positron cluster.", xp: 400, light: 150 },
  [GLIESE_CHRONO_ROCK]: { name: "Chrono Rock", hardness: 5.6, mohs: 8.5, color: "#432c7a", drop: GLIESE_CHRONO_ROCK, req_tier: 5, req_tool: "Drill", desc: "Tidally warped metamorphic rock." },
  [CHRONOS_ORE]: { name: "Chronos Crystal", hardness: 8.4, mohs: 9.5, color: "#ffe657", drop: "Chronos Crystal", req_tier: 5, req_tool: "Drill", desc: "Time-dilated harmonic quartz.", xp: 480, light: 160 },
  [OMEGA_SINGULARITY_MATRIX]: { name: "Singularity Matrix", hardness: 6.0, mohs: 9.0, color: "#1c355e", drop: OMEGA_SINGULARITY_MATRIX, req_tier: 5, req_tool: "Drill", desc: "Hyper-compressed event horizon alloy." },
  [SINGULARITY_ORE]: { name: "Singularity Core", hardness: 9.2, mohs: 10.0, color: "#ffffff", drop: "Singularity Core", req_tier: 5, req_tool: "Drill", desc: "Stabilized micro-singularity.", xp: 650, light: 180 },

  [STONE_PILLAR]: { name: "Stone Pillar", hardness: 1.8, mohs: 5.5, color: "#a0a0a8", drop: STONE_PILLAR, req_tier: 1, req_tool: "Pickaxe", desc: "Classical carved architectural pillar." },
  [MARBLE_BLOCK]: { name: "Marble Block", hardness: 1.6, mohs: 4.5, color: "#ebf0f5", drop: MARBLE_BLOCK, req_tier: 1, req_tool: "Pickaxe", desc: "Pristine calcitic metamorphic rock." },
  [NEON_LAMP]: { name: "Neon Cyber-Lamp", hardness: 0.6, mohs: 3.0, color: "#50ffdc", drop: NEON_LAMP, req_tier: 1, req_tool: "Any", desc: "High-efficiency argon luminary.", light: 180 },
  [TECH_PLATING]: { name: "Hull Plating", hardness: 3.6, mohs: 6.5, color: "#373c4b", drop: TECH_PLATING, req_tier: 3, req_tool: "Pickaxe", desc: "Titanium alloy structural plating." },
  [WOOD_TABLE]: { name: "Oak Table", hardness: 1.0, mohs: 2.5, color: "#9b6941", drop: WOOD_TABLE, req_tier: 0, req_tool: "Axe", desc: "Rustic domestic timber table." },
  [WOOD_CHAIR]: { name: "Oak Chair", hardness: 0.7, mohs: 2.5, color: "#915f37", drop: WOOD_CHAIR, req_tier: 0, req_tool: "Axe", desc: "Sturdy carved wooden chair." },
  [CRYSTAL_GLASS]: { name: "Crystal Glass", hardness: 1.0, mohs: 6.5, color: "#bef0ff", drop: CRYSTAL_GLASS, req_tier: 1, req_tool: "Pickaxe", desc: "Diamond-reinforced blast glass." },

  // Expanded Ores (69 - 73)
  [COBALT_ORE]: { name: "Cobalt Ore", hardness: 3.0, mohs: 5.8, color: "#2b6eff", drop: "Cobalt Ore", req_tier: 2, req_tool: "Pickaxe", desc: "Magnetic blue transition metal vein.", xp: 30 },
  [URANIUM_ORE]: { name: "Uranium Ore", hardness: 4.0, mohs: 6.5, color: "#55ff38", drop: "Uranium Ore", req_tier: 3, req_tool: "Pickaxe", desc: "Radioactive fissile isotope deposit.", xp: 55, light: 85 },
  [AMETHYST_CLUSTER]: { name: "Amethyst Geode", hardness: 3.4, mohs: 7.0, color: "#b84dff", drop: "Amethyst", req_tier: 3, req_tool: "Pickaxe", desc: "Resonant violet quartz crystal formation.", xp: 50, light: 75 },
  [AETHERIUM_ORE]: { name: "Aetherium Vein", hardness: 5.2, mohs: 8.2, color: "#00f7ff", drop: "Aetherium Shard", req_tier: 4, req_tool: "Pickaxe", desc: "Zero-point luminescent mantle crystal.", xp: 120, light: 130 },
  [BIOLUME_MOSS]: { name: "Biolume Mycelium", hardness: 1.0, mohs: 2.0, color: "#26f7b2", drop: BIOLUME_MOSS, req_tier: 0, req_tool: "Shovel", desc: "Glowing subterranean fungal turf.", xp: 15, light: 115 },

  // Expanded Sci-Fi Base Decorators (74 - 84)
  [COPPER_PLATING]: { name: "Copper Hull", hardness: 2.2, mohs: 4.5, color: "#d4753b", drop: COPPER_PLATING, req_tier: 1, req_tool: "Pickaxe", desc: "Riveted industrial copper-bronze bulkhead." },
  [HOLO_TERMINAL]: { name: "Holo-Terminal", hardness: 1.8, mohs: 5.0, color: "#1cd8ff", drop: HOLO_TERMINAL, req_tier: 1, req_tool: "Pickaxe", desc: "Animated holographic command console.", light: 155 },
  [RUNIC_OBELISK]: { name: "Runic Monolith", hardness: 3.5, mohs: 6.5, color: "#2a243b", drop: RUNIC_OBELISK, req_tier: 2, req_tool: "Pickaxe", desc: "Carved obsidian etched with glowing glyphs.", light: 125 },
  [BIO_GLASS]: { name: "Biodome Hex-Glass", hardness: 1.5, mohs: 6.0, color: "#78ffd6", drop: BIO_GLASS, req_tier: 1, req_tool: "Pickaxe", desc: "Honeycomb-reinforced habitat glass." },
  [PLASMA_SCONCE]: { name: "Plasma Sconce", hardness: 0.5, mohs: 3.0, color: "#ff47b5", drop: PLASMA_SCONCE, req_tier: 0, req_tool: "Any", desc: "Wall-mounted magenta plasma luminary.", light: 195 },
  [GILDED_MARBLE]: { name: "Gilded Marble", hardness: 2.0, mohs: 5.0, color: "#f2f4fa", drop: GILDED_MARBLE, req_tier: 1, req_tool: "Pickaxe", desc: "Polished white marble with gold filigree." },
  [STEEL_GRATE]: { name: "Steel Catwalk Grate", hardness: 2.2, mohs: 5.5, color: "#7d8799", drop: STEEL_GRATE, req_tier: 1, req_tool: "Pickaxe", desc: "Perforated industrial walkway mesh." },
  [CRYO_TUBE]: { name: "Cryo-Stasis Chamber", hardness: 2.8, mohs: 6.0, color: "#38b6ff", drop: CRYO_TUBE, req_tier: 2, req_tool: "Pickaxe", desc: "Bioluminescent suspension pod for bases.", light: 140 },
  [VOID_BRICKS]: { name: "Voidstone Bricks", hardness: 4.8, mohs: 8.0, color: "#1e1333", drop: VOID_BRICKS, req_tier: 4, req_tool: "Pickaxe", desc: "Graviton-infused dark matter masonry." },
  [LASER_BARRIER]: { name: "Forcefield Emitter", hardness: 2.5, mohs: 6.0, color: "#ff2a55", drop: LASER_BARRIER, req_tier: 2, req_tool: "Pickaxe", desc: "Passable plasma containment grid.", light: 150 },
  [CHISELED_BASALT]: { name: "Chiseled Basalt", hardness: 3.5, mohs: 6.5, color: "#363342", drop: CHISELED_BASALT, req_tier: 2, req_tool: "Pickaxe", desc: "Volcanic temple stone with geometric relief." }
};

// =============================================================================
// PLANETARY CONFIGURATION & EXPLORATION MATRIX
// =============================================================================
const PLANET_DATA = {
  "Earth": { tier: 0, name: "Earth", gravity: 0.42, sky_color: "#87c3f5", hazard: "None", req_rocket: null, base_block: STONE, surface_block: GRASS, ore_block: COAL_ORE, desc: "Cradle of humanity." },
  "Moon": { tier: 1, name: "Luna", gravity: 0.16, sky_color: "#0a0a12", hazard: "Vacuum (Low Oxygen)", req_rocket: "Tier 1 Rocket", base_block: MOON_REGOLITH, surface_block: MOON_REGOLITH, ore_block: HELIUM3_ORE, desc: "Airless satellite rich in Helium-3." },
  "Mars": { tier: 2, name: "Mars", gravity: 0.28, sky_color: "#be6e4b", hazard: "Dust Storms", req_rocket: "Tier 2 Rocket", base_block: MARTIAN_SOIL, surface_block: MARTIAN_SOIL, ore_block: TITANIUM_ORE, desc: "Red planet with abundant titanium." },
  "Venus": { tier: 3, name: "Venus", gravity: 0.38, sky_color: "#b4a550", hazard: "Acid Corrosion", req_rocket: "Tier 3 Rocket", base_block: VENUS_ACID_STONE, surface_block: VENUS_ACID_STONE, ore_block: SULFUR_ORE, desc: "Supercritical atmosphere with sulfur deposits." },
  "Mercury": { tier: 4, name: "Mercury", gravity: 0.26, sky_color: "#19141e", hazard: "Solar Radiation", req_rocket: "Tier 4 Rocket", base_block: SOLAR_BASALT, surface_block: SOLAR_BASALT, ore_block: CINNABAR_ORE, desc: "Blistering solar proximity with cinnabar veins." },
  "Europa": { tier: 5, name: "Europa", gravity: 0.22, sky_color: "#14233c", hazard: "Cryogenic Cold", req_rocket: "Tier 5 Rocket", base_block: EUROPA_ICE, surface_block: EUROPA_ICE, ore_block: LITHIUM_BRINE_ORE, desc: "Jovian moon with lithium brine." },
  "Titan": { tier: 6, name: "Titan", gravity: 0.24, sky_color: "#a0823c", hazard: "Toxic Methane", req_rocket: "Tier 6 Rocket", base_block: TITAN_METHANE_CRUST, surface_block: TITAN_METHANE_CRUST, ore_block: HYDROCARBON_ORE, desc: "Saturnian moon of hydrocarbon polymers." },
  "Io": { tier: 7, name: "Io", gravity: 0.30, sky_color: "#8c501e", hazard: "Volcanic Eruptions", req_rocket: "Tier 7 Rocket", base_block: IO_BRIMSTONE, surface_block: IO_BRIMSTONE, ore_block: PYROCLASTIC_ORE, desc: "Volcanic world of pyroclastic ores." },
  "Enceladus": { tier: 8, name: "Enceladus", gravity: 0.14, sky_color: "#1e2d46", hazard: "Cryo Geysers", req_rocket: "Tier 8 Rocket", base_block: ENCELADUS_CRUST, surface_block: ENCELADUS_CRUST, ore_block: DEUTERIUM_ORE, desc: "Ice moon with pure deuterium crystals." },
  "Ceres": { tier: 9, name: "Ceres", gravity: 0.12, sky_color: "#0f0f16", hazard: "Microgravity", req_rocket: "Tier 9 Rocket", base_block: CERES_MATRIX, surface_block: CERES_MATRIX, ore_block: PALLADIUM_ORE, desc: "Asteroid Belt dwarf world rich in palladium." },
  "Triton": { tier: 10, name: "Triton", gravity: 0.20, sky_color: "#192841", hazard: "Nitrogen Geysers", req_rocket: "Tier 10 Rocket", base_block: TRITON_NITROGEN_ICE, surface_block: TRITON_NITROGEN_ICE, ore_block: NEODYMIUM_ORE, desc: "Cryogenic retrograde moon with neodymium." },
  "Pluto": { tier: 11, name: "Pluto", gravity: 0.15, sky_color: "#120c19", hazard: "Cosmic Freeze", req_rocket: "Tier 11 Rocket", base_block: PLUTO_THOLIN_STONE, surface_block: PLUTO_THOLIN_STONE, ore_block: DARK_MATTER_ORE, desc: "Kuiper belt world yielding dark matter." },
  "Sedna": { tier: 12, name: "Sedna", gravity: 0.12, sky_color: "#160a14", hazard: "Vacuum Dispersion", req_rocket: "Tier 12 Rocket", base_block: SEDNA_OORT_SLATE, surface_block: SEDNA_OORT_SLATE, ore_block: TACHYON_ORE, desc: "Distant red body holding tachyon crystals." },
  "Proxima b": { tier: 13, name: "Proxima b", gravity: 0.44, sky_color: "#6e191e", hazard: "Stellar Flares", req_rocket: "Tier 13 Rocket", base_block: PROXIMA_STELLAR_STONE, surface_block: PROXIMA_STELLAR_STONE, ore_block: ANTIMATTER_ORE, desc: "Extrasolar planet with antimatter geodes." },
  "Gliese 581g": { tier: 14, name: "Gliese 581g", gravity: 0.48, sky_color: "#2d1e50", hazard: "Tidal Distortion", req_rocket: "Tier 14 Rocket", base_block: GLIESE_CHRONO_ROCK, surface_block: GLIESE_CHRONO_ROCK, ore_block: CHRONOS_ORE, desc: "Tidally locked super-Earth with chronos crystals." },
  "Omega Prime": { tier: 15, name: "Omega Prime", gravity: 0.55, sky_color: "#0f1e32", hazard: "Gravitational Crush", req_rocket: "Tier 15 Rocket", base_block: OMEGA_SINGULARITY_MATRIX, surface_block: OMEGA_SINGULARITY_MATRIX, ore_block: SINGULARITY_ORE, desc: "The galaxy's edge. Micro-singularity cores." }
};

const PLANET_ORDER = [
  "Earth", "Moon", "Mars", "Venus", "Mercury", "Europa", "Titan",
  "Io", "Enceladus", "Ceres", "Triton", "Pluto", "Sedna",
  "Proxima b", "Gliese 581g", "Omega Prime"
];

// =============================================================================
// CLASS SPECIFICATIONS
// =============================================================================
const CLASSES = {
  "Warrior": { hp: 150, dmg: 18, speed: 4.4, mine_speed: 1.0, color: "#d23c3c", weapon: "Stone Sword", perk: "+20% Knockback & +15% Crit DMG" },
  "Mage": { hp: 95, dmg: 26, speed: 4.1, mine_speed: 1.0, color: "#4682f0", weapon: "Arcane Flame Wand", perk: "+35% Energy Regen & +20% Magic" },
  "Ranger": { hp: 115, dmg: 16, speed: 5.2, mine_speed: 1.1, color: "#32c35f", weapon: "Wood Shortbow", perk: "+25% Crit Chance & Low Dash Cost" },
  "Miner": { hp: 130, dmg: 14, speed: 4.3, mine_speed: 1.8, color: "#e6a01e", weapon: "Stone Pickaxe", perk: "1.8x Dig Speed & 18% Bonus Ore" }
};

// =============================================================================
// EXPEDITION MISSIONS (GUIDED PROGRESSION MILESTONES)
// =============================================================================
const MISSIONS = [
  {
    id: "m1_bench",
    title: "Establish Camp",
    desc: "Chop timber & craft a Workbench",
    rewardText: "+60 XP, Torch x8",
    xp: 60,
    rewardItem: TORCH,
    rewardCount: 8,
    check: (e) => e.player.inv.countItem(WORKBENCH) > 0 || e.isNearStation(WORKBENCH)
  },
  {
    id: "m2_iron",
    title: "Iron Prospecting",
    desc: "Mine 3 Iron Ore underground",
    rewardText: "+80 XP, Coal x6",
    xp: 80,
    rewardItem: "Coal",
    rewardCount: 6,
    check: (e) => e.player.inv.countItem("Iron Ore") >= 3 || e.player.inv.countItem("Iron Ingot") >= 1
  },
  {
    id: "m3_smelt",
    title: "Thermal Forge",
    desc: "Craft a Stone Furnace & smelt Iron Ingot",
    rewardText: "+110 XP, Health Potion x2",
    xp: 110,
    rewardItem: "Health Potion",
    rewardCount: 2,
    check: (e) => e.player.inv.countItem("Iron Ingot") >= 1
  },
  {
    id: "m4_assembler",
    title: "Precision Electronics",
    desc: "Fabricate a Circuit Assembler",
    rewardText: "+150 XP, Micro Circuit x2",
    xp: 150,
    rewardItem: "Micro Circuit",
    rewardCount: 2,
    check: (e) => e.player.inv.countItem(ASSEMBLER) > 0 || e.isNearStation(ASSEMBLER)
  },
  {
    id: "m5_gems",
    title: "Deep Strata Riches",
    desc: "Acquire Diamond or Cobalt Ore",
    rewardText: "+180 XP, Dynamite x3",
    xp: 180,
    rewardItem: "Dynamite",
    rewardCount: 3,
    check: (e) => e.player.inv.countItem("Diamond") >= 1 || e.player.inv.countItem("Cobalt Ore") >= 1 || e.player.inv.countItem("Cobalt Ingot") >= 1
  },
  {
    id: "m6_mantle",
    title: "Mantle Descent",
    desc: "Descend to Earth's Mantle (350m+)",
    rewardText: "+240 XP, Hyper-Shield Flask",
    xp: 240,
    rewardItem: "Hyper-Shield Flask",
    rewardCount: 1,
    check: (e) => e.world.current_planet === "Earth" && Math.floor(e.player.y / TILE_SIZE) >= CRUST_BOTTOM
  },
  {
    id: "m7_lunar",
    title: "Off-World Launch",
    desc: "Launch a Rocket to Luna or beyond",
    rewardText: "+350 XP, Oxygen Tank",
    xp: 350,
    rewardItem: "Oxygen Tank",
    rewardCount: 1,
    check: (e) => e.world.current_planet !== "Earth"
  },
  {
    id: "m8_dynamo",
    title: "Reignite the Dynamo",
    desc: "Craft the Planetary Dynamo",
    rewardText: "+1000 XP (Victory!)",
    xp: 1000,
    rewardItem: null,
    rewardCount: 0,
    check: (e) => e.gameWon || e.player.inv.countItem("Planetary Dynamo") >= 1
  }
];

// =============================================================================
// COMPLETE ITEM DEFINITIONS
// =============================================================================
const ITEM_DEFINITIONS = {
  // Standard & Advanced Melee Weapons
  "Wood Sword": { type: "weapon", dmg: 8, desc: "Carved wooden blade. 8 damage." },
  "Stone Sword": { type: "weapon", dmg: 12, desc: "Granite broadsword. 12 damage." },
  "Iron Dagger": { type: "weapon", dmg: 14, speed: 12, cooldown: 8, critBonus: 0.15, reach: 64, desc: "Swift stabbing blade. Rapid strikes & +15% Crit." },
  "Iron Sword": { type: "weapon", dmg: 18, desc: "Tempered steel blade. 18 damage." },
  "Iron Halberd": { type: "weapon", dmg: 22, reach: 58, desc: "Long thrust polearm. Great reach." },
  "Gold Sword": { type: "weapon", dmg: 24, desc: "Gilded royal longsword. 24 damage." },
  "Cobalt Glaive": { type: "weapon", dmg: 30, reach: 68, desc: "Sweeping magnetic polearm. 30 dmg, long reach." },
  "Obsidian Blade": { type: "weapon", dmg: 28, desc: "Vitreous obsidian cleaver. 28 damage." },
  "Diamond Blade": { type: "weapon", dmg: 34, critBonus: 0.1, desc: "Flawless diamond broadsword. 34 damage." },
  "Core Blade": { type: "weapon", dmg: 42, desc: "Crystalline Inner Core Greatsword. 42 dmg." },
  "Core Hammer": { type: "weapon", dmg: 48, tool_type: "hammer", tier: 5, mult: 2.2, aoe: 1, blastRadius: 72, desc: "Tier 5: Crushing seismic maul with 3x3 blast." },
  "Titanium Battleaxe": { type: "weapon", dmg: 50, desc: "Heavy Martian dual-bladed war axe." },
  "Magma Claymore": { type: "weapon", dmg: 58, blastRadius: 84, desc: "Infused with Ionian heat. Blasts nearby targets." },
  "Aetherium Scythe": { type: "weapon", dmg: 95, reach: 82, slashWave: true, desc: "Reaps targets with zero-point plasma arcs." },
  "Dark Matter Blade": { type: "weapon", dmg: 85, critBonus: 0.15, desc: "Plutonian blade tearing molecular bonds." },
  "Infinity Singularity Blade": { type: "weapon", dmg: 220, reach: 96, slashWave: true, critBonus: 0.25, desc: "The apex weapon of Omega Prime." },

  // Ranged & Magic Weapons
  "Wood Shortbow": { type: "ranged", dmg: 10, desc: "Handcrafted bow. Fires arrows." },
  "Iron Crossbow": { type: "ranged", dmg: 20, cooldown: 14, desc: "Mechanical iron crossbow. High velocity." },
  "Titanium Repeater": { type: "ranged", dmg: 45, cooldown: 11, desc: "Rapid-fire aerospace alloy repeater." },
  "Uranium Railgun": { type: "ranged", dmg: 78, projType: "pulse", pierce: true, desc: "Depleted-uranium hypervelocity slug thrower." },
  "Thermal Pulse Rifle": { type: "ranged", dmg: 65, projType: "pulse", cooldown: 14, desc: "Ionian geothermal beam launcher." },
  "Tachyon Bow": { type: "ranged", dmg: 110, projType: "pulse", pierce: true, cooldown: 12, desc: "Bow firing faster-than-light beams." },
  "Antimatter Annihilator": { type: "ranged", dmg: 150, projType: "pulse", blastRadius: 70, desc: "Proximan cataclysmic blaster." },
  "Arcane Flame Wand": { type: "magic", dmg: 16, desc: "Fires fiery magic sparks." },
  "Frost Scepter": { type: "magic", dmg: 30, projType: "ice", desc: "Europan cryo bolt projector. Chills foes." },
  "Amethyst Star-Staff": { type: "magic", dmg: 44, projType: "homing", desc: "Projects crystalline homing resonance bolts." },
  "Helium Plasma Wand": { type: "magic", dmg: 52, projType: "pulse", desc: "Lunar fusion-charged arcane caster." },

  // Standard Harvesting Tools
  "Wood Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 1, mult: 1.3, desc: "Tier 1: 1.3x speed on Stone & Coal." },
  "Wood Axe": { type: "tool", tool_type: "axe", tier: 0, mult: 1.4, desc: "Tier 0: 1.4x wood speed." },
  "Wood Shovel": { type: "tool", tool_type: "shovel", tier: 0, mult: 1.6, desc: "Tier 0: 1.6x dirt speed." },

  "Stone Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 2, mult: 1.8, desc: "Tier 2: 1.8x speed. Cracks Iron Ore." },
  "Stone Axe": { type: "tool", tool_type: "axe", tier: 0, mult: 2.1, desc: "Tier 0: 2.1x wood speed." },
  "Stone Shovel": { type: "tool", tool_type: "shovel", tier: 0, mult: 2.4, desc: "Tier 0: 2.4x dirt speed." },

  "Iron Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 3, mult: 2.6, desc: "Tier 3: 2.6x speed. Gold & Basalt." },
  "Iron Axe": { type: "tool", tool_type: "axe", tier: 0, mult: 3.0, desc: "Tier 0: 3.0x wood speed." },
  "Iron Shovel": { type: "tool", tool_type: "shovel", tier: 0, mult: 3.4, desc: "Tier 0: 3.4x dirt speed." },

  "Gold Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 3, mult: 3.6, desc: "Tier 3: 3.6x speed. Fast but soft." },
  "Obsidian Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 4, mult: 3.0, desc: "Tier 4: 3.0x speed. Magma Stone." },
  "Diamond Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 4, mult: 4.4, desc: "Tier 4: 4.4x speed. Heavy pick." },
  "Titanium Pickaxe": { type: "tool", tool_type: "pickaxe", tier: 4, mult: 5.2, desc: "Tier 4: 5.2x speed. Aerospace alloy." },
  "Cryo Breaker": { type: "tool", tool_type: "drill", tier: 5, mult: 6.0, desc: "Tier 5 Drill: 6.0x speed. Ultrasonic pick." },
  "Core Drill": { type: "tool", tool_type: "drill", tier: 5, mult: 7.5, desc: "Tier 5 Drill: 7.5x speed. Ultra-pressure drill." },

  // Special Multi-Function Architectural & Excavation Tools
  "Seismic Maul": { type: "tool", tool_type: "hammer", tier: 3, mult: 2.4, aoe: 1, dmg: 26, desc: "Special Tool: Pulverizes a 3x3 rock area at once!" },
  "Aetherium Excavator": { type: "tool", tool_type: "drill", tier: 5, mult: 6.8, aoe: 1, desc: "Special Drill: High-speed 3x3 laser excavation!" },
  "Plasma Vein-Cutter": { type: "tool", tool_type: "drill", tier: 5, mult: 5.8, veinMiner: true, desc: "Special Tool: Automatically chains and mines connected ore veins!" },
  "Warp Grapple": { type: "special", desc: "Special Gadget: Right-click/Use to blink-teleport to cursor position!" },
  "Terra-Shaper": { type: "special", desc: "Architect Tool: Instantly constructs a 5-block bridge of Stone Bricks." },

  // Gadgets, Relics & Accessories
  "Dynamite": { type: "explosive", desc: "High explosive stick. Blasts 3x3 tiles on click." },
  "Prospecting Scanner": { type: "scanner", desc: "Geological pulse detector. Pings ore veins." },
  "Oxygen Tank": { type: "accessory", desc: "Provides life support in planetary vacuum." },
  "Gravity Stabilizer": { type: "accessory", desc: "Normalizes planetary gravity to 1.0g." },
  "Mining Charm": { type: "accessory", desc: "Grants +35% mining speed bonus." },
  "Magnetosphere Ring": { type: "accessory", desc: "Relic: Boosts mining reach by +65px and XP gain by +25%." },

  // Wearable Armor Sets
  "Iron Helmet": { type: "armor", slot: "helmet", defense: 4, desc: "Hardened headgear. +4 Defense." },
  "Thermal Suit": { type: "armor", slot: "chest", defense: 8, desc: "Nullifies Mantle thermal radiation. +8 Defense." },
  "Acid-Resistant Suit": { type: "armor", slot: "chest", defense: 14, desc: "Venusian suit. Immune to acid & heat. +14 Defense." },
  "Core Exosuit": { type: "armor", slot: "chest", defense: 24, desc: "Withstands 330+ GPa pressure & all hazards. +24 Defense." },
  "Core Striders": { type: "armor", slot: "boots", defense: 6, desc: "Reinforced boots. +6 Defense & Lava Mobility." },

  // Consumables
  "Health Potion": { type: "consumable", heal: 50, desc: "Restores 50 HP immediately." },
  "Swiftness Elixir": { type: "consumable", buff: "speed", desc: "Increases sprint velocity by 50% for 30s." },
  "Hyper-Shield Flask": { type: "consumable", heal: 120, desc: "Nanotech emergency repair. Heals 120 HP." },

  // End-Game Victory Artifact & Technology Cores
  "Planetary Dynamo": { type: "victory", desc: "THE REIGNITION CORE! Restores Earth's magnetic dynamo!" },
  "Micro Circuit": { type: "material", desc: "Printed semiconductor board for electronics." },
  "Quantum Processor": { type: "material", desc: "Superconducting quantum computing matrix." },
  "Warp Drive Coil": { type: "material", desc: "Spacetime magnetic confinement coil." },

  // Refined Ingots & Smelted Fuel
  "Iron Ingot": { type: "material", desc: "Refined ferric bar smelted from iron ore." },
  "Gold Ingot": { type: "material", desc: "Gleaming pure gold bullion." },
  "Titanium Ingot": { type: "material", desc: "High-tensile rocket hull plating ingot." },
  "Cobalt Ingot": { type: "material", desc: "Magnetic cobalt superalloy ingot." },
  "Uranium Fuel Rod": { type: "material", desc: "Enriched nuclear power reactor cell." },
  "Coal": { type: "material", desc: "Fossil fuel for torches & furnaces." },
  "Iron Ore": { type: "material", desc: "Raw unrefined ferric mineral." },
  "Gold Ore": { type: "material", desc: "Valuable conductive metallic element." },
  "Diamond": { type: "material", desc: "Ultra-hard tetrahedral diamond crystal." },
  "Obsidian": { type: "material", desc: "Extremely hard vitrified silicate." },
  "Core Metal": { type: "material", desc: "Inner core iron-nickel alloy." },
  "Core Shard": { type: "material", desc: "Harmonic energy crystal from Earth's center." },

  // Extraterrestrial & Exotic Resources
  "Helium-3": { type: "material", desc: "Lunar fusion propellant isotope." },
  "Titanium Ore": { type: "material", desc: "Martian aerospace metal ore." },
  "Sulfur": { type: "material", desc: "Venusian reactive chemical reagent." },
  "Cinnabar": { type: "material", desc: "Hermian thermal crystal." },
  "Lithium Brine": { type: "material", desc: "Europan battery electrolyte." },
  "Hydrocarbon": { type: "material", desc: "Titanian polymer fluid." },
  "Pyroclastic Ore": { type: "material", desc: "Ionian volcanic geothermal core." },
  "Deuterium": { type: "material", desc: "Enceladan fusion propellant." },
  "Palladium": { type: "material", desc: "Cerean catalytic shielding metal." },
  "Neodymium": { type: "material", desc: "Tritonian magnetic mineral." },
  "Dark Matter": { type: "material", desc: "Plutonian gravitational essence." },
  "Tachyon Shard": { type: "material", desc: "Sednan superluminal crystal." },
  "Antimatter": { type: "material", desc: "Proximan annihilation cluster." },
  "Chronos Crystal": { type: "material", desc: "Gliesian temporal shard." },
  "Singularity Core": { type: "material", desc: "Omega Prime micro-engine core." },
  "Cobalt Ore": { type: "material", desc: "Raw blue magnetic mineral." },
  "Uranium Ore": { type: "material", desc: "Unrefined radioactive fissile ore." },
  "Amethyst": { type: "material", desc: "Faceted violet piezoelectric quartz." },
  "Aetherium Shard": { type: "material", desc: "Hyper-dense zero-point crystal." }
};

// Procedurally Register Rockets (Tiers 1 - 15)
for (let t = 1; t <= 15; t++) {
  ITEM_DEFINITIONS[`Tier ${t} Rocket`] = {
    type: "rocket",
    dest: PLANET_ORDER[t],
    tier: t,
    desc: `Tier ${t} Interplanetary Vessel. Capable of navigating to ${PLANET_ORDER[t]}.`
  };
}

// =============================================================================
// COMPREHENSIVE RECIPES DATABASE (BALANCED & SOFTLOCK-FREE)
// =============================================================================
const RECIPES = [
  // Hand Crafting (Basic Survival & Timber)
  { result: PLANKS, count: 4, req: { [WOOD]: 1 }, station: "hand" },
  { result: WORKBENCH, count: 1, req: { [PLANKS]: 4 }, station: "hand" },
  { result: TORCH, count: 4, req: { [WOOD]: 1, "Coal": 1 }, station: "hand" },
  { result: FURNACE, count: 1, req: { [STONE]: 8, "Coal": 2 }, station: "hand" },
  { result: "Wood Pickaxe", count: 1, req: { [PLANKS]: 4 }, station: "hand" },
  { result: "Wood Axe", count: 1, req: { [PLANKS]: 3 }, station: "hand" },
  { result: "Wood Shovel", count: 1, req: { [PLANKS]: 2 }, station: "hand" },
  { result: "Wood Sword", count: 1, req: { [PLANKS]: 3 }, station: "hand" },
  { result: "Wood Shortbow", count: 1, req: { [PLANKS]: 4, "Coal": 1 }, station: "hand" },
  { result: "Stone Pickaxe", count: 1, req: { [STONE]: 4, [PLANKS]: 2 }, station: "hand" },
  { result: "Stone Axe", count: 1, req: { [STONE]: 3, [PLANKS]: 2 }, station: "hand" },
  { result: "Stone Shovel", count: 1, req: { [STONE]: 2, [PLANKS]: 2 }, station: "hand" },
  { result: "Stone Sword", count: 1, req: { [STONE]: 3, [PLANKS]: 2 }, station: "hand" },
  { result: "Dynamite", count: 2, req: { "Coal": 2, [STONE]: 4 }, station: "hand" },
  { result: CHEST, count: 1, req: { [PLANKS]: 8 }, station: "workbench" },

  // Furnace Smelting
  { result: "Iron Ingot", count: 1, req: { "Iron Ore": 1, "Coal": 1 }, station: "furnace" },
  { result: "Gold Ingot", count: 1, req: { "Gold Ore": 1, "Coal": 1 }, station: "furnace" },
  { result: "Titanium Ingot", count: 1, req: { "Titanium Ore": 1, "Coal": 2 }, station: "furnace" },
  { result: "Cobalt Ingot", count: 1, req: { "Cobalt Ore": 1, "Coal": 1 }, station: "furnace" },
  { result: "Uranium Fuel Rod", count: 1, req: { "Uranium Ore": 2, "Iron Ingot": 1 }, station: "furnace" },
  { result: GLASS, count: 2, req: { [STONE]: 2, "Coal": 1 }, station: "furnace" },

  // Workbench Equipment, Tools & Classic Architecture
  { result: "Iron Pickaxe", count: 1, req: { "Iron Ingot": 3, [PLANKS]: 2 }, station: "workbench" },
  { result: "Iron Axe", count: 1, req: { "Iron Ingot": 3, [PLANKS]: 2 }, station: "workbench" },
  { result: "Iron Shovel", count: 1, req: { "Iron Ingot": 1, [PLANKS]: 2 }, station: "workbench" },
  { result: "Iron Sword", count: 1, req: { "Iron Ingot": 2, [PLANKS]: 1 }, station: "workbench" },
  { result: "Iron Dagger", count: 1, req: { "Iron Ingot": 1, [PLANKS]: 1 }, station: "workbench" },
  { result: "Iron Halberd", count: 1, req: { "Iron Ingot": 3, [PLANKS]: 3 }, station: "workbench" },
  { result: "Iron Crossbow", count: 1, req: { "Iron Ingot": 3, [PLANKS]: 2 }, station: "workbench" },
  { result: "Iron Helmet", count: 1, req: { "Iron Ingot": 5 }, station: "workbench" },
  { result: "Gold Pickaxe", count: 1, req: { "Gold Ingot": 3, [PLANKS]: 2 }, station: "workbench" },
  { result: "Gold Sword", count: 1, req: { "Gold Ingot": 2, [PLANKS]: 1 }, station: "workbench" },
  { result: "Cobalt Glaive", count: 1, req: { "Cobalt Ingot": 4, [PLANKS]: 2 }, station: "workbench" },
  { result: "Amethyst Star-Staff", count: 1, req: { "Amethyst": 5, "Gold Ingot": 3 }, station: "workbench" },
  { result: "Obsidian Pickaxe", count: 1, req: { "Obsidian": 4, [PLANKS]: 2 }, station: "workbench" },
  { result: "Obsidian Blade", count: 1, req: { "Obsidian": 4, "Iron Ingot": 2 }, station: "workbench" },
  { result: "Diamond Pickaxe", count: 1, req: { "Diamond": 3, "Gold Ingot": 2 }, station: "workbench" },
  { result: "Diamond Blade", count: 1, req: { "Diamond": 2, "Gold Ingot": 1 }, station: "workbench" },
  { result: "Mining Charm", count: 1, req: { "Gold Ingot": 2, "Diamond": 1 }, station: "workbench" },
  { result: "Magnetosphere Ring", count: 1, req: { "Cobalt Ingot": 4, "Gold Ingot": 2, "Amethyst": 2 }, station: "workbench" },
  { result: "Health Potion", count: 1, req: { [WOOD]: 1, "Coal": 1 }, station: "workbench" },

  // Special Multi-Function Tools
  { result: "Seismic Maul", count: 1, req: { "Cobalt Ingot": 4, "Iron Ingot": 4, [PLANKS]: 2 }, station: "workbench" },
  { result: "Terra-Shaper", count: 1, req: { "Cobalt Ingot": 2, "Amethyst": 2, [STONE_BRICKS]: 10 }, station: "workbench" },
  { result: "Titanium Pickaxe", count: 1, req: { "Titanium Ingot": 8, "Diamond": 2 }, station: "workbench" },
  { result: "Titanium Battleaxe", count: 1, req: { "Titanium Ingot": 10, [PLANKS]: 4 }, station: "workbench" },
  { result: "Magma Claymore", count: 1, req: { "Pyroclastic Ore": 8, "Obsidian": 6 }, station: "workbench" },

  // Structural & Architectural Masonry
  { result: STONE_BRICKS, count: 4, req: { [STONE]: 4 }, station: "workbench" },
  { result: BASALT_BRICKS, count: 4, req: { [BASALT]: 4 }, station: "workbench" },
  { result: STONE_PILLAR, count: 2, req: { [STONE_BRICKS]: 2 }, station: "workbench" },
  { result: MARBLE_BLOCK, count: 4, req: { [STONE]: 4, [GLASS]: 1 }, station: "workbench" },
  { result: GILDED_MARBLE, count: 4, req: { [MARBLE_BLOCK]: 4, "Gold Ingot": 1 }, station: "workbench" },
  { result: CHISELED_BASALT, count: 4, req: { [BASALT_BRICKS]: 4 }, station: "workbench" },
  { result: NEON_LAMP, count: 2, req: { [GLASS]: 2, "Gold Ingot": 1 }, station: "workbench" },
  { result: TECH_PLATING, count: 4, req: { "Iron Ingot": 2, "Titanium Ingot": 1 }, station: "workbench" },
  { result: COPPER_PLATING, count: 6, req: { "Iron Ingot": 1, [STONE]: 4 }, station: "workbench" },
  { result: STEEL_GRATE, count: 6, req: { "Iron Ingot": 2 }, station: "workbench" },
  { result: BIO_GLASS, count: 6, req: { [GLASS]: 4, "Cobalt Ingot": 1 }, station: "workbench" },
  { result: PLASMA_SCONCE, count: 4, req: { "Amethyst": 1, "Iron Ingot": 1 }, station: "workbench" },
  { result: RUNIC_OBELISK, count: 2, req: { "Obsidian": 2, "Amethyst": 1 }, station: "workbench" },
  { result: VOID_BRICKS, count: 6, req: { [BASALT_BRICKS]: 6, "Aetherium Shard": 1 }, station: "workbench" },
  { result: WOOD_TABLE, count: 1, req: { [PLANKS]: 4 }, station: "workbench" },
  { result: WOOD_CHAIR, count: 2, req: { [PLANKS]: 3 }, station: "workbench" },
  { result: CRYSTAL_GLASS, count: 2, req: { [GLASS]: 2, "Diamond": 1 }, station: "workbench" },
  { result: LANTERN, count: 1, req: { "Iron Ingot": 1, [TORCH]: 1 }, station: "workbench" },
  { result: BOOKSHELF, count: 1, req: { [PLANKS]: 6 }, station: "workbench" },
  { result: IRON_BARS, count: 4, req: { "Iron Ingot": 2 }, station: "workbench" },

  // Manufacturing Stations
  { result: ASSEMBLER, count: 1, req: { "Iron Ingot": 6, "Gold Ingot": 2, [GLASS]: 2 }, station: "workbench" },
  { result: LAUNCHPAD, count: 1, req: { "Iron Ingot": 12, "Gold Ingot": 4, "Diamond": 2 }, station: "workbench" },

  // Circuit Assembler Products & High-Tech Electronics
  { result: "Micro Circuit", count: 2, req: { "Gold Ingot": 1, "Iron Ingot": 1, [GLASS]: 1 }, station: "assembler" },
  { result: "Quantum Processor", count: 1, req: { "Micro Circuit": 2, "Diamond": 1, "Helium-3": 2 }, station: "assembler" },
  { result: "Prospecting Scanner", count: 1, req: { "Micro Circuit": 1, "Iron Ingot": 2, [GLASS]: 1 }, station: "assembler" },
  { result: "Oxygen Tank", count: 1, req: { "Iron Ingot": 4, [GLASS]: 2, "Micro Circuit": 1 }, station: "assembler" },
  { result: "Gravity Stabilizer", count: 1, req: { "Quantum Processor": 1, "Titanium Ingot": 4 }, station: "assembler" },
  { result: "Warp Grapple", count: 1, req: { "Cobalt Ingot": 4, "Amethyst": 3, "Micro Circuit": 1 }, station: "assembler" },
  { result: "Aetherium Excavator", count: 1, req: { "Aetherium Shard": 4, "Titanium Ingot": 4, "Uranium Fuel Rod": 2 }, station: "assembler" },
  { result: "Plasma Vein-Cutter", count: 1, req: { "Aetherium Shard": 3, "Uranium Fuel Rod": 2, "Micro Circuit": 2 }, station: "assembler" },
  { result: "Uranium Railgun", count: 1, req: { "Uranium Fuel Rod": 3, "Titanium Ingot": 6, "Micro Circuit": 2 }, station: "assembler" },
  { result: "Arcane Flame Wand", count: 1, req: { "Gold Ingot": 3, "Coal": 4, "Micro Circuit": 1 }, station: "assembler" },
  { result: "Helium Plasma Wand", count: 1, req: { "Helium-3": 6, "Gold Ingot": 4, "Diamond": 2 }, station: "assembler" },
  { result: "Swiftness Elixir", count: 2, req: { "Lithium Brine": 1, "Health Potion": 2 }, station: "assembler" },
  { result: "Hyper-Shield Flask", count: 1, req: { "Helium-3": 2, "Health Potion": 2 }, station: "assembler" },
  { result: "Acid-Resistant Suit", count: 1, req: { "Sulfur": 8, "Titanium Ingot": 6 }, station: "assembler" },
  { result: "Cryo Breaker", count: 1, req: { "Lithium Brine": 6, "Titanium Ingot": 8 }, station: "assembler" },
  { result: "Frost Scepter", count: 1, req: { "Lithium Brine": 8, "Quantum Processor": 1 }, station: "assembler" },
  { result: "Thermal Pulse Rifle", count: 1, req: { "Pyroclastic Ore": 6, "Quantum Processor": 2 }, station: "assembler" },
  { result: "Aetherium Scythe", count: 1, req: { "Aetherium Shard": 6, "Cobalt Ingot": 4, "Quantum Processor": 1 }, station: "assembler" },
  { result: HOLO_TERMINAL, count: 1, req: { "Micro Circuit": 1, [GLASS]: 2, "Iron Ingot": 2 }, station: "assembler" },
  { result: CRYO_TUBE, count: 1, req: { [BIO_GLASS]: 4, "Cobalt Ingot": 2, "Micro Circuit": 1 }, station: "assembler" },
  { result: LASER_BARRIER, count: 4, req: { "Uranium Fuel Rod": 1, "Iron Ingot": 2 }, station: "assembler" },

  // Inner Core Gear & Planetary Dynamo
  { result: "Core Drill", count: 1, req: { [BASALT]: 8, "Iron Ingot": 6, "Diamond": 2 }, station: "workbench" },
  { result: "Thermal Suit", count: 1, req: { [BASALT]: 12, "Obsidian": 6 }, station: "workbench" },
  { result: "Core Striders", count: 1, req: { [BASALT]: 8, "Obsidian": 4 }, station: "workbench" },
  { result: "Core Exosuit", count: 1, req: { "Thermal Suit": 1, "Core Metal": 6, "Core Shard": 2 }, station: "workbench" },
  { result: "Core Blade", count: 1, req: { "Core Metal": 6, "Core Shard": 2 }, station: "workbench" },
  { result: "Core Hammer", count: 1, req: { "Core Metal": 6, "Core Shard": 2, [PLANKS]: 2 }, station: "workbench" },
  { result: "Planetary Dynamo", count: 1, req: { "Core Metal": 10, "Core Shard": 4, "Diamond": 4, "Obsidian": 8 }, station: "workbench" },

  // Interplanetary Aerospace Rocket Upgrades (Tiers 1 - 15)
  { result: "Tier 1 Rocket", count: 1, req: { "Iron Ingot": 16, "Gold Ingot": 6, "Micro Circuit": 2 }, station: "launchpad" },
  { result: "Tier 2 Rocket", count: 1, req: { "Tier 1 Rocket": 1, "Helium-3": 8, "Iron Ingot": 12 }, station: "launchpad" },
  { result: "Tier 3 Rocket", count: 1, req: { "Tier 2 Rocket": 1, "Titanium Ingot": 10, "Micro Circuit": 4 }, station: "launchpad" },
  { result: "Tier 4 Rocket", count: 1, req: { "Tier 3 Rocket": 1, "Sulfur": 10, "Titanium Ingot": 8 }, station: "launchpad" },
  { result: "Tier 5 Rocket", count: 1, req: { "Tier 4 Rocket": 1, "Cinnabar": 8, "Quantum Processor": 1 }, station: "launchpad" },
  { result: "Tier 6 Rocket", count: 1, req: { "Tier 5 Rocket": 1, "Lithium Brine": 10, "Titanium Ingot": 12 }, station: "launchpad" },
  { result: "Tier 7 Rocket", count: 1, req: { "Tier 6 Rocket": 1, "Hydrocarbon": 12, "Quantum Processor": 2 }, station: "launchpad" },
  { result: "Tier 8 Rocket", count: 1, req: { "Tier 7 Rocket": 1, "Pyroclastic Ore": 8, "Obsidian": 8 }, station: "launchpad" },
  { result: "Tier 9 Rocket", count: 1, req: { "Tier 8 Rocket": 1, "Deuterium": 10, "Quantum Processor": 2 }, station: "launchpad" },
  { result: "Tier 10 Rocket", count: 1, req: { "Tier 9 Rocket": 1, "Palladium": 8, "Titanium Ingot": 14 }, station: "launchpad" },
  { result: "Tier 11 Rocket", count: 1, req: { "Tier 10 Rocket": 1, "Neodymium": 10, "Quantum Processor": 3 }, station: "launchpad" },
  { result: "Tier 12 Rocket", count: 1, req: { "Tier 11 Rocket": 1, "Dark Matter": 6, "Quantum Processor": 4 }, station: "launchpad" },
  { result: "Tier 13 Rocket", count: 1, req: { "Tier 12 Rocket": 1, "Tachyon Shard": 8, "Warp Drive Coil": 1 }, station: "launchpad" },
  { result: "Tier 14 Rocket", count: 1, req: { "Tier 13 Rocket": 1, "Antimatter": 8, "Warp Drive Coil": 2 }, station: "launchpad" },
  { result: "Tier 15 Rocket", count: 1, req: { "Tier 14 Rocket": 1, "Chronos Crystal": 8, "Warp Drive Coil": 3 }, station: "launchpad" },

  // Particle Collider Exotic Fabrication (Softlock-Free Spacetime Engineering)
  { result: PARTICLE_COLLIDER, count: 1, req: { "Core Metal": 8, "Dark Matter": 4, "Quantum Processor": 2 }, station: "assembler" },
  { result: "Warp Drive Coil", count: 1, req: { "Neodymium": 4, "Tachyon Shard": 4, "Dark Matter": 2, "Quantum Processor": 1 }, station: "particle_collider" },
  { result: "Dark Matter Blade", count: 1, req: { "Dark Matter": 8, "Titanium Ingot": 8 }, station: "particle_collider" },
  { result: "Tachyon Bow", count: 1, req: { "Tachyon Shard": 6, "Quantum Processor": 2 }, station: "particle_collider" },
  { result: "Antimatter Annihilator", count: 1, req: { "Antimatter": 8, "Warp Drive Coil": 1 }, station: "particle_collider" },
  { result: "Infinity Singularity Blade", count: 1, req: { "Singularity Core": 4, "Chronos Crystal": 4, "Warp Drive Coil": 2 }, station: "particle_collider" }
];
// =============================================================================
// ASTROSTRATA: REIGNITION — COMPLETE ZERO-DEPENDENCY ENGINE (PART 2 / 5)
// UI Geometry Helpers, Adaptive Touch Controls, 1024x1024 High-Detail
// Procedural Pixel-Art Atlas, Procedural Web Audio Synth & Radial Lighting
// =============================================================================

// UI Coordinate Helpers
const INV_UI_W = 840;
const INV_UI_H = 560;
const INV_UI_X = Math.floor((SCREEN_WIDTH - INV_UI_W) / 2);
const INV_UI_Y = Math.floor((SCREEN_HEIGHT - INV_UI_H) / 2);

function getSlotRect(idx) {
  const col = idx % 10;
  const gx = INV_UI_X + 156 + col * 48;
  const gy = (idx < 10) ? (INV_UI_Y + 184) : (idx < 20) ? (INV_UI_Y + 72) : (INV_UI_Y + 122);
  return { x: gx, y: gy, w: 44, h: 44 };
}

function getArmorRect(slotName) {
  const ax = INV_UI_X + 20;
  const ay = INV_UI_Y + ((slotName === "helmet") ? 72 : (slotName === "chest") ? 122 : 184);
  return { x: ax, y: ay, w: 44, h: 44 };
}

function getBlockMaterial(bid) {
  if ([DIRT, GRASS, MOON_REGOLITH, MARTIAN_SOIL, TITAN_METHANE_CRUST, BIOLUME_MOSS].includes(bid)) return "dirt";
  if ([WOOD, PLANKS, WORKBENCH, BOOKSHELF, WOOD_TABLE, WOOD_CHAIR].includes(bid)) return "wood";
  if ([LEAVES].includes(bid)) return "leaves";
  if ([GLASS, CRYSTAL_GLASS, BIO_GLASS, LASER_BARRIER].includes(bid)) return "glass";
  if ([
    INNER_CORE_METAL, CORE_CRYSTAL, OBSIDIAN, IRON_BARS, LANTERN, DIAMOND_ORE, HELIUM3_ORE,
    TITANIUM_ORE, SULFUR_ORE, CINNABAR_ORE, LITHIUM_BRINE_ORE, HYDROCARBON_ORE, PYROCLASTIC_ORE,
    DEUTERIUM_ORE, PALLADIUM_ORE, NEODYMIUM_ORE, DARK_MATTER_ORE, TACHYON_ORE, ANTIMATTER_ORE,
    CHRONOS_ORE, SINGULARITY_ORE, LAUNCHPAD, ASSEMBLER, PARTICLE_COLLIDER, TECH_PLATING, NEON_LAMP,
    COBALT_ORE, URANIUM_ORE, AMETHYST_CLUSTER, AETHERIUM_ORE, COPPER_PLATING, HOLO_TERMINAL,
    RUNIC_OBELISK, STEEL_GRATE, CRYO_TUBE, PLASMA_SCONCE
  ].includes(bid)) return "metal";
  if ([MAGMA_STONE, MOLTEN_CORE].includes(bid)) return "magma";
  return "stone";
}

function getPlayerMiningCapability(player) {
  const sel = player.inv.getSelected();
  const charmMult = (player.inv.countItem("Mining Charm") > 0) ? 1.35 : 1.0;
  if (!sel || !ITEM_DEFINITIONS[sel.item]) {
    return { type: "hand", tier: 0, mult: 1.0 * charmMult, name: "Bare Hand" };
  }
  const idata = ITEM_DEFINITIONS[sel.item];
  return {
    type: idata.tool_type || "hand",
    tier: idata.tier || 0,
    mult: (idata.mult || 1.0) * charmMult,
    name: sel.item
  };
}

function evaluateMiningInteraction(player, tileId) {
  const bdata = BLOCK_DATA[tileId] || {};
  const reqTier = bdata.req_tier || 0;
  const reqTool = bdata.req_tool || "Any";
  const mohs = bdata.mohs || 1.0;
  const cap = getPlayerMiningCapability(player);

  if (reqTier === 0 && ["Any", "Shovel", "Axe"].includes(reqTool)) {
    const eff = ["shovel", "axe"].includes(cap.type) ? cap.mult : 1.0;
    return { canDamage: true, canDrop: true, effMult: eff, msg: "Harvestable" };
  }
  if (cap.tier < reqTier - 1) {
    return { canDamage: false, canDrop: false, effMult: 0.0, msg: "DEFLECTED (Tool Weak)" };
  }
  if (cap.type === "hand" && mohs >= 4.0) {
    return { canDamage: false, canDrop: false, effMult: 0.0, msg: "DEFLECTED (Hand Abrasion)" };
  }

  let isProperTool = false;
  if (reqTool === "Pickaxe" && ["pickaxe", "drill", "hammer"].includes(cap.type)) isProperTool = true;
  else if (reqTool === "Drill" && ["drill", "hammer"].includes(cap.type)) isProperTool = true;
  else if (reqTool === "Shovel" && cap.type === "shovel") isProperTool = true;
  else if (reqTool === "Axe" && cap.type === "axe") isProperTool = true;

  if (!isProperTool) {
    return { canDamage: true, canDrop: false, effMult: 0.25, msg: "Wrong Tool (No Drop)" };
  }
  if (cap.tier < reqTier) {
    return { canDamage: true, canDrop: false, effMult: 0.40, msg: "Chipping (Tier Low)" };
  }
  return { canDamage: true, canDrop: true, effMult: cap.mult, msg: "Harvestable" };
}

// Adaptive Phone & Tablet Touch Layout Configuration
const isPhoneDevice = (('ontouchstart' in window) || navigator.maxTouchPoints > 0) &&
                      Math.min(window.screen.width, window.screen.height) < 520;

const TOUCH_CONTROLS = {
  // Left Hand: Movement
  btnLeft: {
    id: "left",
    x: isPhoneDevice ? 52 : 40,
    y: SCREEN_HEIGHT - (isPhoneDevice ? 145 : 135),
    w: isPhoneDevice ? 84 : 76,
    h: isPhoneDevice ? 84 : 76,
    pad: isPhoneDevice ? 18 : 14,
    label: "◀"
  },
  btnRight: {
    id: "right",
    x: isPhoneDevice ? 148 : 126,
    y: SCREEN_HEIGHT - (isPhoneDevice ? 145 : 135),
    w: isPhoneDevice ? 84 : 76,
    h: isPhoneDevice ? 84 : 76,
    pad: isPhoneDevice ? 18 : 14,
    label: "▶"
  },

  // Right Hand: Action & Jump
  btnJump: {
    id: "jump",
    x: SCREEN_WIDTH - (isPhoneDevice ? 165 : 145),
    y: SCREEN_HEIGHT - (isPhoneDevice ? 235 : 215),
    w: isPhoneDevice ? 94 : 84,
    h: isPhoneDevice ? 82 : 76,
    pad: isPhoneDevice ? 18 : 14,
    label: "JUMP"
  },
  btnMine: {
    id: "mine",
    x: SCREEN_WIDTH - (isPhoneDevice ? 215 : 195),
    y: SCREEN_HEIGHT - (isPhoneDevice ? 140 : 130),
    w: isPhoneDevice ? 84 : 76,
    h: isPhoneDevice ? 84 : 76,
    pad: isPhoneDevice ? 18 : 14,
    label: "DIG"
  },
  btnPlace: {
    id: "place",
    x: SCREEN_WIDTH - (isPhoneDevice ? 115 : 105),
    y: SCREEN_HEIGHT - (isPhoneDevice ? 140 : 130),
    w: isPhoneDevice ? 84 : 76,
    h: isPhoneDevice ? 84 : 76,
    pad: isPhoneDevice ? 18 : 14,
    label: "USE"
  },

  // Top Utility Bar
  btnHeal: {
    id: "heal",
    x: SCREEN_WIDTH - (isPhoneDevice ? 190 : 180),
    y: 16,
    w: isPhoneDevice ? 78 : 72,
    h: isPhoneDevice ? 42 : 38,
    pad: 10,
    label: "HEAL"
  },
  btnInv: {
    id: "inv",
    x: SCREEN_WIDTH - (isPhoneDevice ? 102 : 95),
    y: 16,
    w: isPhoneDevice ? 78 : 72,
    h: isPhoneDevice ? 42 : 38,
    pad: 10,
    label: "INV"
  }
};

// =============================================================================
// HIGH-DETAIL PROCEDURAL PIXEL-ART TEXTURE ATLAS (1024x1024)
// Deterministic Multi-Layer Shaders for Blocks (0-84), Tools, Weapons & Items
// =============================================================================
class UnifiedTextureAtlas {
  constructor() {
    this.atlas = document.createElement("canvas");
    this.atlas.width = 1024;
    this.atlas.height = 1024;
    this.ctx = this.atlas.getContext("2d");
    this.ctx.imageSmoothingEnabled = false;
    this.coords = new Map();
    this.nextIndex = 0;
    this._bakeAll();
  }

  _allocSlot(key) {
    const idx = this.nextIndex++;
    const col = idx % 32;
    const row = Math.floor(idx / 32);
    const pos = { sx: col * 32, sy: row * 32 };
    this.coords.set(key, pos);
    return pos;
  }

  get(key) {
    return this.coords.get(key) || null;
  }

  draw(targetCtx, key, dx, dy, dw = 32, dh = 32) {
    const pos = this.coords.get(key);
    if (!pos) return;
    targetCtx.drawImage(this.atlas, pos.sx, pos.sy, 32, 32, dx, dy, dw, dh);
  }

  _hash(x, y, seed = 1) {
    let h = (x * 374761393 + y * 668265263 + seed * 1442695041) | 0;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  }

  _hexToRgb(hex) {
    const c = (hex || "#787880").replace("#", "");
    return {
      r: parseInt(c.substring(0, 2), 16) || 120,
      g: parseInt(c.substring(2, 4), 16) || 120,
      b: parseInt(c.substring(4, 6), 16) || 128
    };
  }

  _shade(rgb, factor) {
    return `rgb(${Math.min(255, Math.max(0, Math.floor(rgb.r * factor)))}, ${Math.min(255, Math.max(0, Math.floor(rgb.g * factor)))}, ${Math.min(255, Math.max(0, Math.floor(rgb.b * factor)))})`;
  }

  _bakeRockMatrix(ctx, baseRgb, seed, isStratified = true) {
    for (let px = 0; px < 16; px++) {
      for (let py = 0; py < 16; py++) {
        const n = this._hash(px, py, seed);
        const wave = isStratified ? Math.sin(py * 0.7 + Math.sin(px * 0.5)) * 0.08 : 0;
        let f = 0.88 + n * 0.24 + wave;
        if ((px + py * 3) % 7 === 0 && n < 0.35) f = 0.62;
        if (n > 0.88) f = 1.18;
        ctx.fillStyle = this._shade(baseRgb, f);
        ctx.fillRect(px * 2, py * 2, 2, 2);
      }
    }
  }

  _bakeAll() {
    const ctx = this.ctx;

    // 1. Bake Blocks (0 - 84) with Procedural Pixel Shaders
    for (const [bidStr, data] of Object.entries(BLOCK_DATA)) {
      const bid = Number(bidStr);
      if (bid === AIR) continue;

      const { sx, sy } = this._allocSlot("b_" + bid);
      const base = this._hexToRgb(data.color);
      const hi = this._shade(base, 1.38);
      const midHi = this._shade(base, 1.15);
      const dark = this._shade(base, 0.58);
      const deepDark = this._shade(base, 0.38);

      ctx.save();
      ctx.translate(sx, sy);

      // Deterministic Base Rock / Soil Shader
      this._bakeRockMatrix(ctx, base, bid * 17, bid !== DIRT && bid !== GRASS);

      if (bid === GRASS || bid === BIOLUME_MOSS) {
        const dirtRgb = this._hexToRgb(bid === BIOLUME_MOSS ? "#1b2838" : "#734b2d");
        this._bakeRockMatrix(ctx, dirtRgb, bid * 31, false);
        const topColor = (bid === BIOLUME_MOSS) ? "#26f7b2" : "#58b832";
        const topHi = (bid === BIOLUME_MOSS) ? "#a8ffea" : "#8ae63c";
        const topDark = (bid === BIOLUME_MOSS) ? "#118a62" : "#2d6e14";
        for (let x = 0; x < 16; x++) {
          const bladeH = 4 + Math.floor(this._hash(x, 0, bid) * 4);
          for (let y = 0; y < bladeH; y++) {
            ctx.fillStyle = (y === 0) ? topHi : (y < bladeH - 1) ? topColor : topDark;
            ctx.fillRect(x * 2, y * 2, 2, 2);
          }
        }
        ctx.fillStyle = topHi;
        ctx.fillRect(6, 2, 2, 2);
        ctx.fillRect(22, 2, 2, 2);
      } else if (bid === CHEST) {
        ctx.fillStyle = "#5e3618"; ctx.fillRect(2, 4, 28, 26);
        ctx.fillStyle = "#9c5e2b"; ctx.fillRect(4, 6, 24, 22);
        ctx.fillStyle = "#3b200c"; ctx.fillRect(4, 14, 24, 3);
        ctx.fillStyle = "#8c96a8"; ctx.fillRect(6, 4, 4, 26); ctx.fillRect(22, 4, 4, 26);
        ctx.fillStyle = "#ffd700"; ctx.fillRect(13, 11, 6, 8);
        ctx.fillStyle = "#ff3b56"; ctx.fillRect(15, 13, 2, 4);
      } else if (
        data.name.includes("Ore") || data.name.includes("Crystal") || data.name.includes("Shard") ||
        data.name.includes("Core") || data.name.includes("Geode") || data.name.includes("Vein")
      ) {
        const pMatch = PLANET_ORDER.find(p => PLANET_DATA[p]?.ore_block === bid);
        const hostColor = (bid > 30 && pMatch)
          ? this._hexToRgb(BLOCK_DATA[PLANET_DATA[pMatch].base_block]?.color)
          : this._hexToRgb("#686a75");
        this._bakeRockMatrix(ctx, hostColor, bid * 13, true);

        // Faceted Crystalline Nodules
        const clusters = [[6, 6, 7, 7], [18, 5, 8, 6], [7, 18, 9, 7], [19, 17, 7, 8], [13, 12, 6, 6]];
        for (const [cx, cy, cw, ch] of clusters) {
          ctx.fillStyle = deepDark; ctx.fillRect(cx - 1, cy - 1, cw + 2, ch + 2);
          ctx.fillStyle = data.color; ctx.fillRect(cx, cy, cw, ch);
          ctx.fillStyle = dark; ctx.fillRect(cx + 2, cy + ch - 2, cw - 2, 2); ctx.fillRect(cx + cw - 2, cy + 2, 2, ch - 2);
          ctx.fillStyle = hi; ctx.fillRect(cx, cy, cw - 2, 2); ctx.fillRect(cx, cy, 2, ch - 2);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(cx + 1, cy + 1, 2, 2);
        }
      } else if (bid === WOOD) {
        for (let x = 0; x < 16; x++) {
          for (let y = 0; y < 16; y++) {
            const ridge = Math.sin(x * 1.1 + this._hash(x, y, 9) * 0.8);
            ctx.fillStyle = ridge > 0.3 ? "#8c5830" : ridge > -0.3 ? "#6e4220" : "#4d2c14";
            ctx.fillRect(x * 2, y * 2, 2, 2);
          }
        }
      } else if (bid === PLANKS || bid === BOOKSHELF || bid === WORKBENCH || bid === WOOD_TABLE || bid === WOOD_CHAIR) {
        for (let y = 0; y < 32; y++) {
          const row = Math.floor(y / 8);
          const grain = this._hash(row, y, 44) * 0.16;
          ctx.fillStyle = this._shade(base, 0.92 + grain);
          ctx.fillRect(0, y, 32, 1);
        }
        for (const py of [0, 8, 16, 24]) {
          ctx.fillStyle = "#4d2e16"; ctx.fillRect(0, py, 32, 2);
          ctx.fillStyle = "#d9a76c"; ctx.fillRect(0, py + 2, 32, 1);
          const jointX = ((py * 3) % 20) + 6;
          ctx.fillStyle = "#4d2e16"; ctx.fillRect(jointX, py, 2, 8);
        }
        if (bid === WORKBENCH) {
          ctx.fillStyle = "#3c2314"; ctx.fillRect(4, 12, 10, 8); ctx.fillRect(18, 12, 10, 8);
          ctx.fillStyle = "#ffd700"; ctx.fillRect(6, 14, 6, 4);
        } else if (bid === BOOKSHELF) {
          ctx.fillStyle = "#26160c"; ctx.fillRect(3, 4, 26, 10); ctx.fillRect(3, 18, 26, 10);
          const bColors = ["#e63c3c", "#3c8ce6", "#46c864", "#ffd700", "#b450f0", "#ff8c28"];
          for (let bx = 4; bx < 27; bx += 4) {
            ctx.fillStyle = bColors[(bx * 3) % bColors.length]; ctx.fillRect(bx, 5, 3, 9);
            ctx.fillStyle = bColors[(bx * 7 + 2) % bColors.length]; ctx.fillRect(bx, 19, 3, 9);
            ctx.fillStyle = "#ffffff"; ctx.fillRect(bx, 7, 3, 1); ctx.fillRect(bx, 21, 3, 1);
          }
        }
      } else if ([STONE_BRICKS, BASALT_BRICKS, VOID_BRICKS, GILDED_MARBLE, MARBLE_BLOCK, CHISELED_BASALT].includes(bid)) {
        if (bid === CHISELED_BASALT || bid === GILDED_MARBLE) {
          ctx.fillStyle = dark; ctx.fillRect(0, 0, 32, 32);
          ctx.fillStyle = data.color; ctx.fillRect(2, 2, 28, 28);
          ctx.strokeStyle = (bid === GILDED_MARBLE) ? "#ffd700" : hi;
          ctx.lineWidth = 2;
          ctx.strokeRect(5, 5, 22, 22);
          ctx.strokeRect(10, 10, 12, 12);
          ctx.fillStyle = (bid === GILDED_MARBLE) ? "#ffd700" : deepDark;
          ctx.fillRect(14, 14, 4, 4);
        } else {
          ctx.fillStyle = deepDark; ctx.fillRect(0, 0, 32, 32);
          const rows = [
            { y: 1, h: 9, offsets: [1, 17] },
            { y: 12, h: 8, offsets: [-7, 9, 25] },
            { y: 22, h: 9, offsets: [1, 17] }
          ];
          for (const r of rows) {
            for (const ox of r.offsets) {
              const sVar = 0.92 + this._hash(ox, r.y, bid) * 0.18;
              ctx.fillStyle = this._shade(base, sVar); ctx.fillRect(ox, r.y, 14, r.h);
              ctx.fillStyle = hi; ctx.fillRect(ox, r.y, 14, 1); ctx.fillRect(ox, r.y, 1, r.h);
              ctx.fillStyle = dark; ctx.fillRect(ox, r.y + r.h - 1, 14, 1);
            }
          }
        }
      } else if (bid === STONE_PILLAR) {
        ctx.fillStyle = dark; ctx.fillRect(0, 0, 32, 32);
        for (const px of [3, 10, 17, 24]) {
          ctx.fillStyle = data.color; ctx.fillRect(px, 0, 5, 32);
          ctx.fillStyle = hi; ctx.fillRect(px, 0, 2, 32);
        }
      } else if ([TECH_PLATING, COPPER_PLATING, ASSEMBLER, LAUNCHPAD, PARTICLE_COLLIDER, HOLO_TERMINAL, CRYO_TUBE, RUNIC_OBELISK, STEEL_GRATE].includes(bid)) {
        ctx.fillStyle = deepDark; ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = data.color; ctx.fillRect(2, 2, 28, 28);
        ctx.fillStyle = midHi; ctx.fillRect(3, 3, 26, 2); ctx.fillRect(3, 3, 2, 26);
        ctx.fillStyle = dark; ctx.fillRect(5, 27, 24, 2); ctx.fillRect(27, 5, 2, 24);
        ctx.fillStyle = hi;
        for (const [rx, ry] of [[5, 5], [25, 5], [5, 25], [25, 25]]) ctx.fillRect(rx, ry, 2, 2);

        if (bid === HOLO_TERMINAL) {
          ctx.fillStyle = "#081826"; ctx.fillRect(5, 5, 22, 16);
          ctx.fillStyle = "#1cd8ff"; ctx.fillRect(7, 8, 12, 2); ctx.fillRect(7, 12, 18, 2); ctx.fillRect(7, 16, 9, 2);
          ctx.fillStyle = "#ffd700"; ctx.fillRect(8, 24, 16, 3);
        } else if (bid === CRYO_TUBE) {
          ctx.fillStyle = "#0d2b45"; ctx.fillRect(6, 3, 20, 26);
          ctx.fillStyle = "#38b6ff"; ctx.fillRect(8, 5, 16, 22);
          ctx.fillStyle = "#b8ecff"; ctx.fillRect(10, 7, 4, 18);
        } else if (bid === RUNIC_OBELISK) {
          ctx.fillStyle = "#b84dff"; ctx.fillRect(14, 5, 4, 22); ctx.fillRect(9, 10, 14, 3); ctx.fillRect(10, 18, 12, 3);
          ctx.fillStyle = "#f0d4ff"; ctx.fillRect(15, 7, 2, 18);
        } else if (bid === PARTICLE_COLLIDER || bid === ASSEMBLER) {
          ctx.fillStyle = "#12151f"; ctx.fillRect(7, 7, 18, 18);
          ctx.strokeStyle = (bid === PARTICLE_COLLIDER) ? "#ff2e93" : "#50ffdc"; ctx.lineWidth = 2;
          ctx.strokeRect(9, 9, 14, 14);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(14, 14, 4, 4);
        } else if (bid === LAUNCHPAD) {
          ctx.fillStyle = "#ffd700"; ctx.fillRect(3, 3, 26, 6);
          ctx.fillStyle = "#14161f";
          for (let hx = 4; hx < 28; hx += 6) ctx.fillRect(hx, 3, 3, 6);
        } else if (bid === STEEL_GRATE) {
          ctx.clearRect(4, 4, 24, 24);
          ctx.strokeStyle = midHi; ctx.lineWidth = 2;
          for (let i = 4; i <= 28; i += 6) {
            ctx.beginPath(); ctx.moveTo(i, 2); ctx.lineTo(i, 30); ctx.stroke();
            ctx.beginPath(); ctx.moveTo(2, i); ctx.lineTo(30, i); ctx.stroke();
          }
        }
      } else if ([GLASS, CRYSTAL_GLASS, BIO_GLASS, LASER_BARRIER].includes(bid)) {
        ctx.clearRect(0, 0, 32, 32);
        ctx.fillStyle = (bid === LASER_BARRIER) ? "rgba(255, 42, 85, 0.28)" : (bid === BIO_GLASS) ? "rgba(120, 255, 214, 0.25)" : "rgba(180, 235, 255, 0.25)";
        ctx.fillRect(0, 0, 32, 32);
        ctx.strokeStyle = data.color; ctx.lineWidth = 2;
        ctx.strokeRect(1, 1, 30, 30);
        ctx.strokeStyle = "rgba(255, 255, 255, 0.8)";
        ctx.beginPath();
        ctx.moveTo(6, 20); ctx.lineTo(20, 6);
        ctx.moveTo(12, 24); ctx.lineTo(24, 12);
        ctx.stroke();
      } else if ([TORCH, LANTERN, NEON_LAMP, PLASMA_SCONCE].includes(bid)) {
        ctx.clearRect(0, 0, 32, 32);
        if (bid === TORCH) {
          ctx.fillStyle = "#6e4220"; ctx.fillRect(14, 13, 4, 16);
          ctx.fillStyle = "#ff4600"; ctx.fillRect(12, 6, 8, 8);
          ctx.fillStyle = "#ffd700"; ctx.fillRect(13, 8, 6, 5);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(15, 9, 2, 3);
        } else {
          ctx.fillStyle = "#2b3240"; ctx.fillRect(9, 4, 14, 24);
          ctx.fillStyle = data.color; ctx.fillRect(11, 7, 10, 18);
          ctx.fillStyle = "#ffffff"; ctx.fillRect(14, 9, 4, 14);
        }
      } else if (bid === FURNACE) {
        ctx.fillStyle = "#64646e"; ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = "#323237"; ctx.fillRect(6, 12, 20, 16);
        ctx.fillStyle = "#ff550a"; ctx.fillRect(9, 16, 14, 10);
        ctx.fillStyle = "#ffdd4b"; ctx.fillRect(12, 19, 8, 5);
      } else if (bid === LAVA) {
        ctx.fillStyle = "#eb460a"; ctx.fillRect(0, 0, 32, 32);
        ctx.fillStyle = "#ffaf1e"; ctx.fillRect(0, 0, 32, 8);
      }

      // 3D Inner Bevel
      if (![AIR, LAVA, TORCH, LANTERN, NEON_LAMP, PLASMA_SCONCE, GLASS, CRYSTAL_GLASS, BIO_GLASS, LASER_BARRIER, STEEL_GRATE].includes(bid)) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.22)";
        ctx.fillRect(0, 0, 32, 2); ctx.fillRect(0, 0, 2, 32);
        ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
        ctx.fillRect(0, 30, 32, 2); ctx.fillRect(30, 0, 2, 32);
      }
      ctx.restore();
    }

    // 2. Bake Weapons, Tools, Armor & Special Gadgets
    for (const [name, idata] of Object.entries(ITEM_DEFINITIONS)) {
      const { sx, sy } = this._allocSlot("i_" + name);
      const tColor = name.includes("Wood") ? "#b57c43" :
                     name.includes("Stone") ? "#9ea4b0" :
                     name.includes("Iron") ? "#e1e8f5" :
                     name.includes("Gold") ? "#ffd700" :
                     name.includes("Cobalt") || name.includes("Seismic") ? "#3b82ff" :
                     name.includes("Uranium") ? "#55ff38" :
                     name.includes("Amethyst") || name.includes("Warp") ? "#c864ff" :
                     name.includes("Aetherium") || name.includes("Plasma") ? "#00f7ff" :
                     name.includes("Diamond") ? "#50e1ff" :
                     name.includes("Obsidian") ? "#8c46e6" :
                     name.includes("Titanium") ? "#9ab8d9" :
                     name.includes("Core") || name.includes("Magma") || name.includes("Thermal") ? "#ff551e" :
                     name.includes("Singularity") || name.includes("Dark Matter") ? "#d24dff" : "#5adcff";

      const rgb = this._hexToRgb(tColor);
      const hi = this._shade(rgb, 1.4);
      const dark = this._shade(rgb, 0.55);

      ctx.save();
      ctx.translate(sx, sy);

      if (idata.tool_type === "drill") {
        ctx.fillStyle = "#2a303d"; ctx.fillRect(3, 11, 13, 12);
        ctx.fillStyle = tColor; ctx.fillRect(5, 13, 9, 8);
        ctx.fillStyle = "#181c24"; ctx.fillRect(6, 23, 5, 5);
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(16, 9); ctx.lineTo(30, 17); ctx.lineTo(16, 25); ctx.closePath(); ctx.fill();
        ctx.fillStyle = tColor;
        ctx.beginPath(); ctx.moveTo(16, 11); ctx.lineTo(28, 17); ctx.lineTo(16, 23); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(18, 15, 6, 2);
      } else if (idata.tool_type === "hammer") {
        ctx.strokeStyle = "#5c3818"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(5, 27); ctx.lineTo(22, 10); ctx.stroke();
        ctx.save();
        ctx.translate(20, 12);
        ctx.rotate(-Math.PI / 4);
        ctx.fillStyle = dark; ctx.fillRect(-9, -7, 18, 14);
        ctx.fillStyle = tColor; ctx.fillRect(-7, -5, 14, 10);
        ctx.fillStyle = hi; ctx.fillRect(-7, -5, 14, 3);
        ctx.fillStyle = "#ffd700"; ctx.fillRect(-2, -7, 4, 14);
        ctx.restore();
      } else if (idata.tool_type === "pickaxe") {
        ctx.strokeStyle = "#422610"; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(22, 10); ctx.stroke();
        ctx.strokeStyle = "#8c5828"; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(22, 10); ctx.stroke();
        ctx.strokeStyle = dark; ctx.lineWidth = 6;
        ctx.beginPath(); ctx.arc(21, 11, 9, Math.PI * 0.8, Math.PI * 1.65); ctx.stroke();
        ctx.strokeStyle = tColor; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.arc(21, 11, 9, Math.PI * 0.82, Math.PI * 1.63); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(19, 3, 4, 2);
      } else if (idata.tool_type === "axe" || name.includes("Battleaxe")) {
        ctx.strokeStyle = "#5c3818"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(23, 9); ctx.stroke();
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(15, 4); ctx.lineTo(29, 7); ctx.lineTo(25, 21); ctx.lineTo(14, 14); ctx.closePath(); ctx.fill();
        ctx.fillStyle = tColor;
        ctx.beginPath(); ctx.moveTo(16, 6); ctx.lineTo(27, 8); ctx.lineTo(24, 19); ctx.lineTo(15, 13); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(23, 8, 2, 8);
      } else if (idata.tool_type === "shovel") {
        ctx.strokeStyle = "#5c3818"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(20, 12); ctx.stroke();
        ctx.fillStyle = dark; ctx.beginPath(); ctx.arc(23, 9, 7, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = tColor; ctx.beginPath(); ctx.arc(23, 9, 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = hi; ctx.fillRect(21, 5, 4, 2);
      } else if (idata.type === "weapon") {
        ctx.fillStyle = "#ffd700"; ctx.fillRect(4, 25, 4, 4);
        ctx.strokeStyle = "#6e3b1e"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(12, 20); ctx.stroke();
        ctx.strokeStyle = "#ffd700"; ctx.lineWidth = 3.5;
        ctx.beginPath(); ctx.moveTo(8, 15); ctx.lineTo(17, 24); ctx.stroke();
        ctx.strokeStyle = dark; ctx.lineWidth = 6.5;
        ctx.beginPath(); ctx.moveTo(13, 19); ctx.lineTo(28, 4); ctx.stroke();
        ctx.strokeStyle = tColor; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(13, 19); ctx.lineTo(27, 5); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(14, 18); ctx.lineTo(27, 5); ctx.stroke();
      } else if (idata.type === "ranged") {
        ctx.strokeStyle = dark; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.arc(13, 16, 11, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
        ctx.strokeStyle = tColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(13, 16, 11, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(14, 5); ctx.lineTo(14, 27); ctx.stroke();
      } else if (idata.type === "magic" || idata.type === "special") {
        ctx.strokeStyle = "#4a2c6b"; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.moveTo(6, 26); ctx.lineTo(21, 11); ctx.stroke();
        ctx.fillStyle = tColor; ctx.beginPath(); ctx.arc(23, 9, 6.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(22, 8, 3, 0, Math.PI * 2); ctx.fill();
      } else if (idata.type === "armor") {
        ctx.fillStyle = dark; ctx.fillRect(5, 5, 22, 22);
        ctx.fillStyle = tColor;
        if (idata.slot === "helmet") {
          ctx.fillRect(7, 7, 18, 16);
          ctx.fillStyle = "#121621"; ctx.fillRect(10, 14, 12, 5);
          ctx.fillStyle = hi; ctx.fillRect(9, 8, 14, 3);
        } else if (idata.slot === "boots") {
          ctx.clearRect(0, 0, 32, 32);
          ctx.fillStyle = dark; ctx.fillRect(5, 11, 9, 16); ctx.fillRect(18, 11, 9, 16);
          ctx.fillStyle = tColor; ctx.fillRect(6, 12, 7, 13); ctx.fillRect(19, 12, 7, 13);
        } else {
          ctx.fillRect(6, 6, 20, 20);
          ctx.fillStyle = "#ffd700"; ctx.fillRect(13, 11, 6, 8);
          ctx.fillStyle = hi; ctx.fillRect(8, 8, 5, 14);
        }
      } else if (idata.type === "consumable") {
        const liq = name.includes("Health") ? "#ff2e4c" : name.includes("Swift") ? "#ffd700" : "#00f7ff";
        ctx.fillStyle = "#a87e51"; ctx.fillRect(13, 3, 6, 4);
        ctx.fillStyle = "rgba(210, 240, 255, 0.85)"; ctx.beginPath(); ctx.arc(16, 19, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = liq; ctx.beginPath(); ctx.arc(16, 20, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(11, 15, 3, 5);
      } else if (idata.type === "explosive") {
        ctx.fillStyle = "#dc2828"; ctx.fillRect(11, 10, 10, 16);
        ctx.strokeStyle = "#ffd700"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(16, 10); ctx.lineTo(20, 4); ctx.stroke();
      } else if (idata.type === "rocket") {
        ctx.fillStyle = "#d8e2f0";
        ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(24, 22); ctx.lineTo(8, 22); ctx.closePath(); ctx.fill();
        ctx.fillStyle = tColor;
        ctx.beginPath(); ctx.moveTo(16, 2); ctx.lineTo(20, 10); ctx.lineTo(12, 10); ctx.closePath(); ctx.fill();
        ctx.fillRect(10, 16, 12, 4);
        ctx.fillStyle = "#50e1ff"; ctx.beginPath(); ctx.arc(16, 13, 3, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ff550a"; ctx.fillRect(12, 22, 8, 6);
      } else if (name.includes("Ingot")) {
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(4, 22); ctx.lineTo(9, 10); ctx.lineTo(27, 10); ctx.lineTo(23, 22); ctx.closePath(); ctx.fill();
        ctx.fillStyle = tColor;
        ctx.beginPath(); ctx.moveTo(6, 20); ctx.lineTo(10, 11); ctx.lineTo(25, 11); ctx.lineTo(22, 20); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(11, 12, 11, 2);
      } else {
        ctx.fillStyle = dark;
        ctx.beginPath(); ctx.moveTo(16, 4); ctx.lineTo(27, 12); ctx.lineTo(23, 26); ctx.lineTo(9, 26); ctx.lineTo(5, 12); ctx.closePath(); ctx.fill();
        ctx.fillStyle = tColor;
        ctx.beginPath(); ctx.moveTo(16, 6); ctx.lineTo(25, 13); ctx.lineTo(21, 24); ctx.lineTo(11, 24); ctx.lineTo(7, 13); ctx.closePath(); ctx.fill();
        ctx.fillStyle = hi;
        ctx.beginPath(); ctx.moveTo(16, 8); ctx.lineTo(21, 13); ctx.lineTo(16, 19); ctx.lineTo(11, 13); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(13, 10, 3, 3);
      }
      ctx.restore();
    }

    // 3. Bake Crack Overlays (0 - 9)
    for (let stage = 0; stage < 10; stage++) {
      const { sx, sy } = this._allocSlot("crack_" + stage);
      ctx.save();
      ctx.translate(sx, sy);
      ctx.strokeStyle = `rgba(10, 12, 18, ${0.55 + stage * 0.045})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(16, 16); ctx.lineTo(16 - stage * 1.5, 16 + stage * 1.4);
      ctx.moveTo(16, 16); ctx.lineTo(16 + stage * 1.5, 16 - stage * 1.3);
      if (stage > 3) {
        ctx.moveTo(16, 16); ctx.lineTo(16 - stage * 1.2, 16 - stage * 1.4);
        ctx.moveTo(16, 16); ctx.lineTo(16 + stage * 1.4, 16 + stage * 1.2);
      }
      ctx.stroke();
      ctx.restore();
    }
  }
}

// =============================================================================
// PROCEDURAL AUDIO SYNTHESIZER (WEB AUDIO API)
// Pure Mathematical Sound Buffers: Zero 404s, Zero External Asset Overhead
// =============================================================================
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.buffers = {};
    this.enabled = false;
    this.muted = false;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    this.ctx = new AudioContextClass();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = this.muted ? 0 : 0.32;
    this.masterGain.connect(this.ctx.destination);
    this.enabled = true;
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this._bakeAllSounds();
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.32, this.ctx.currentTime);
    }
    return this.muted;
  }

  play(name, pitchJitter = 0) {
    if (this.muted || !this.enabled || !this.ctx || !this.buffers[name]) return;
    if (this.ctx.state === "suspended") this.ctx.resume();
    const src = this.ctx.createBufferSource();
    src.buffer = this.buffers[name];
    if (pitchJitter > 0) {
      src.playbackRate.value = 1 + (Math.random() * 2 - 1) * pitchJitter;
    }
    src.connect(this.masterGain || this.ctx.destination);
    src.start();
  }

  _makeBuffer(dur, generator) {
    const sr = this.ctx.sampleRate;
    const n = Math.floor(sr * dur);
    const buf = this.ctx.createBuffer(1, n, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      data[i] = generator(t, i, n, sr);
    }
    return buf;
  }

  _bakeAllSounds() {
    this.buffers.mine_dirt = this._makeBuffer(0.045, (t) => (Math.sin(2 * Math.PI * 125 * t) * 0.7 + (Math.random() * 0.6 - 0.3)) * ((1 - t) ** 2));
    this.buffers.mine_stone = this._makeBuffer(0.04, (t) => (Math.sin(2 * Math.PI * 1420 * t) * 0.85 + (Math.random() * 0.3 - 0.15)) * ((1 - t) ** 3));
    this.buffers.mine_glass = this._makeBuffer(0.04, (t) => Math.sin(2 * Math.PI * 2100 * t) * ((1 - t) ** 2));
    this.buffers.mine_wood = this._makeBuffer(0.05, (t) => Math.sin(2 * Math.PI * (460 - t * 240) * t) * ((1 - t) ** 2.2));
    this.buffers.mine_leaves = this._makeBuffer(0.035, (t) => (Math.random() * 1.6 - 0.8) * (1 - t));
    this.buffers.mine_metal = this._makeBuffer(0.06, (t) => (Math.sin(2 * Math.PI * 1760 * t) * 0.6 + Math.sin(2 * Math.PI * 2350 * t) * 0.4) * ((1 - t) ** 1.8));
    this.buffers.mine_magma = this._makeBuffer(0.055, (t) => (Math.sin(2 * Math.PI * 1100 * t) * 0.5 + (Math.random() - 0.5)) * ((1 - t) ** 2));

    this.buffers.break_dirt = this._makeBuffer(0.12, (t) => (Math.sin(2 * Math.PI * 85 * t) * 0.6 + (Math.random() * 0.8 - 0.4)) * (1 - t));
    this.buffers.break_stone = this._makeBuffer(0.14, (t) => ((Math.random() * 1.4 - 0.7) + Math.sin(2 * Math.PI * 95 * t) * 0.3) * (1 - t));
    this.buffers.break_wood = this._makeBuffer(0.13, (t) => (Math.sin(2 * Math.PI * 280 * t) * 0.5 + (Math.random() - 0.5)) * ((1 - t) ** 1.5));
    this.buffers.break_leaves = this.buffers.mine_leaves;
    this.buffers.break_metal = this._makeBuffer(0.18, (t) => (Math.sin(2 * Math.PI * 1480 * t) * 0.5 + (Math.random() - 0.5)) * ((1 - t) ** 1.2));
    this.buffers.break_magma = this.buffers.break_stone;
    this.buffers.break_glass = this._makeBuffer(0.14, (t) => (Math.random() * 1.8 - 0.9) * ((1 - t) ** 1.8));

    this.buffers.jump = this._makeBuffer(0.11, (t) => Math.sin(2 * Math.PI * (240 + 320 * t) * t) * (1 - t));
    this.buffers.dash = this._makeBuffer(0.14, (t) => ((Math.random() * 1.2 - 0.6) * 0.55 + Math.sin(2 * Math.PI * (520 - 340 * t) * t) * 0.45) * ((1 - t) ** 1.3));
    this.buffers.place = this._makeBuffer(0.06, (t) => (2 * Math.abs(2 * (((150 - 80 * t) * t) % 1) - 1) - 1) * (1 - t));
    this.buffers.hurt = this._makeBuffer(0.16, (t) => (2 * (((170 - 120 * t) * t) % 1) - 1) * (1 - t));
    this.buffers.crit = this._makeArpeggio([880, 1320], 0.12);
    this.buffers.ice = this._makeBuffer(0.12, (t) => Math.sin(2 * Math.PI * (1600 - 400 * t) * t) * ((1 - t) ** 1.6));
    this.buffers.enemy_shoot = this._makeBuffer(0.12, (t) => Math.sin(2 * Math.PI * (340 - 180 * t) * t) * ((1 - t) ** 1.4));
    this.buffers.click = this._makeBuffer(0.025, (t) => Math.sin(2 * Math.PI * (800 - 400 * t) * t) * (1 - t));
    this.buffers.burn = this._makeBuffer(0.16, (t) => (Math.random() * 1.6 - 0.8 + Math.sin(2 * Math.PI * 220 * t) * 0.4) * (1 - t));
    this.buffers.smelt = this._makeBuffer(0.24, (t) => (Math.random() * 1.6 - 0.8 + Math.sin(2 * Math.PI * 220 * t) * 0.4) * (1 - t));
    this.buffers.radar = this._makeBuffer(0.22, (t) => Math.sin(2 * Math.PI * (1320 - t * 400) * t) * ((1 - t) ** 1.2));
    this.buffers.launch = this._makeBuffer(0.65, (t) => Math.sin(2 * Math.PI * (80 + 800 * t) * t) * (1 - t));
    this.buffers.boom = this._makeBuffer(0.40, (t) => ((Math.random() * 2 - 1) * 0.8 + Math.sin(2 * Math.PI * 65 * t) * 0.2) * ((1 - t) ** 1.5));

    this.buffers.craft = this._makeArpeggio([523, 659, 784], 0.20);
    this.buffers.potion = this._makeArpeggio([440, 554, 659], 0.15);
    this.buffers.bonus = this._makeArpeggio([880, 1175], 0.14);
    this.buffers.level_up = this._makeArpeggio([523, 659, 784, 1046], 0.35);
    this.buffers.mission = this._makeArpeggio([523, 659, 784, 1046, 1318], 0.42);
    this.buffers.warp = this._makeArpeggio([300, 450, 600, 900, 1200], 0.40);
  }

  _makeArpeggio(freqs, dur) {
    const sr = this.ctx.sampleRate;
    const n = Math.floor(sr * dur);
    const buf = this.ctx.createBuffer(1, n, sr);
    const data = buf.getChannelData(0);
    const step = Math.floor(n / freqs.length);
    for (let i = 0; i < n; i++) {
      const idx = Math.min(freqs.length - 1, Math.floor(i / step));
      const f = freqs[idx];
      const env = 1 - ((i % step) / step);
      data[i] = Math.sin(2 * Math.PI * f * (i / sr)) * env * 0.8;
    }
    return buf;
  }
}

// =============================================================================
// PRE-BAKED RADIAL LIGHTING ENGINE
// Quarter-Resolution Multiply Compositing: Smooth Cave Shadows Without FPS Drops
// =============================================================================
class OptimizedLighting {
  constructor() {
    this.canvas = document.createElement("canvas");
    this.canvas.width = LIGHT_W;
    this.canvas.height = LIGHT_H;
    this.ctx = this.canvas.getContext("2d");
    this.tick = 0;

    this.stamps = {};
    for (const r of [16, 24, 35, 45]) {
      const cvs = document.createElement("canvas");
      cvs.width = r * 2;
      cvs.height = r * 2;
      const c = cvs.getContext("2d");
      const g = c.createRadialGradient(r, r, 2, r, r, r);
      g.addColorStop(0, "rgba(255, 225, 165, 0.96)");
      g.addColorStop(0.45, "rgba(255, 185, 95, 0.45)");
      g.addColorStop(1, "rgba(0, 0, 0, 0)");
      c.fillStyle = g;
      c.fillRect(0, 0, r * 2, r * 2);
      this.stamps[r] = cvs;
    }
  }

  _getStamp(rad) {
    if (rad <= 18) return { stamp: this.stamps[16], r: 16 };
    if (rad <= 28) return { stamp: this.stamps[24], r: 24 };
    if (rad <= 38) return { stamp: this.stamps[35], r: 35 };
    return { stamp: this.stamps[45], r: 45 };
  }

  render(mainCtx, player, world, camX, camY, projectiles = []) {
    this.tick++;
    const pTx = Math.floor((player.x + player.w / 2) / TILE_SIZE);
    const pTy = Math.floor(player.y / TILE_SIZE);
    const pSurfY = world.getSurfaceY(pTx);

    let caveAmb = "#24232c";
    if (world.current_planet === "Earth") {
      if (pTy < CRUST_BOTTOM) {
        caveAmb = "#24232c";
      } else if (pTy < UPPER_MANTLE_BOTTOM) {
        caveAmb = "#2a1e22";
      } else if (pTy < LOWER_MANTLE_BOTTOM) {
        caveAmb = "#522819";
      } else if (pTy < OUTER_CORE_BOTTOM) {
        caveAmb = "#984c16";
      } else {
        caveAmb = "#bab086";
      }
    } else {
      caveAmb = "#1b1c26";
    }

    this.ctx.globalCompositeOperation = "source-over";
    this.ctx.fillStyle = caveAmb;
    this.ctx.fillRect(0, 0, LIGHT_W, LIGHT_H);

    const minTx = Math.max(0, Math.floor(camX / TILE_SIZE));
    const maxTx = Math.min(world.width, Math.ceil((camX + SCREEN_WIDTH) / TILE_SIZE));
    const minTy = Math.max(0, Math.floor(camY / TILE_SIZE));
    const maxTy = Math.min(world.height, Math.ceil((camY + SCREEN_HEIGHT) / TILE_SIZE));

    const hasBrightAtmo = ["Mars", "Venus", "Titan", "Io", "Proxima b"].includes(world.current_planet);
    const surfLight = world.current_planet === "Earth" ? "#ffffff" : hasBrightAtmo ? "#bcc0cc" : "#808aa4";
    const fadeH = Math.ceil((TILE_SIZE * 2.2) / LIGHT_SCALE);

    for (let tx = minTx; tx < maxTx; tx++) {
      const colSurfY = world.getSurfaceY(tx);
      const colX = Math.floor((tx * TILE_SIZE - camX) / LIGHT_SCALE);
      const nextX = Math.ceil(((tx + 1) * TILE_SIZE - camX) / LIGHT_SCALE);
      const colW = Math.max(1, nextX - colX);
      const surfScreenY = Math.floor(((colSurfY + 0.5) * TILE_SIZE - camY) / LIGHT_SCALE);

      if (surfScreenY > 0) {
        this.ctx.fillStyle = surfLight;
        this.ctx.fillRect(colX, 0, colW, Math.min(LIGHT_H, surfScreenY));
      }
      if (surfScreenY < LIGHT_H && surfScreenY + fadeH > 0) {
        const g = this.ctx.createLinearGradient(0, surfScreenY, 0, surfScreenY + fadeH);
        g.addColorStop(0, surfLight);
        g.addColorStop(1, caveAmb);
        this.ctx.fillStyle = g;
        this.ctx.fillRect(colX, surfScreenY, colW, fadeH);
      }
    }

    this.ctx.globalCompositeOperation = "lighter";

    // Player subterranean headlamp (full underground, subtle on dark worlds, off in bright Earth daylight)
    if (pTy > pSurfY || world.current_planet !== "Earth") {
      const px = Math.floor((player.x + player.w / 2 - camX) / LIGHT_SCALE);
      const py = Math.floor((player.y + player.h / 2 - camY) / LIGHT_SCALE);
      const pStamp = this.stamps[35];
      if (pStamp) {
        this.ctx.save();
        this.ctx.globalAlpha = (pTy > pSurfY) ? 0.92 : 0.45;
        this.ctx.drawImage(pStamp, px - 35, py - 35);
        this.ctx.restore();
      }
    }

    for (let tx = minTx; tx < maxTx; tx++) {
      for (let ty = minTy; ty < maxTy; ty++) {
        const t = world.getTile(tx, ty);
        if (BLOCK_DATA[t] && BLOCK_DATA[t].light) {
          const lx = Math.floor((tx * TILE_SIZE + TILE_SIZE / 2 - camX) / LIGHT_SCALE);
          const ly = Math.floor((ty * TILE_SIZE + TILE_SIZE / 2 - camY) / LIGHT_SCALE);
          const targetRad = Math.floor(BLOCK_DATA[t].light / LIGHT_SCALE);
          const { stamp, r } = this._getStamp(targetRad);
          const flick = (t === TORCH || t === LAVA || t === MAGMA_STONE || t === MOLTEN_CORE)
            ? 0.88 + Math.sin(this.tick * 0.16 + tx * 2.7 + ty * 5.3) * 0.1
            : 1.0;
          if (flick < 0.99) {
            this.ctx.save();
            this.ctx.globalAlpha = flick;
            this.ctx.drawImage(stamp, lx - r, ly - r);
            this.ctx.restore();
          } else {
            this.ctx.drawImage(stamp, lx - r, ly - r);
          }
        }
      }
    }

    // Dynamic glow for projectiles
    const prStamp = this.stamps[16];
    if (prStamp && projectiles.length > 0) {
      this.ctx.save();
      this.ctx.globalAlpha = 0.72;
      for (const p of projectiles) {
        if (p.type !== "arrow") {
          const lx = Math.floor((p.x - camX) / LIGHT_SCALE);
          const ly = Math.floor((p.y - camY) / LIGHT_SCALE);
          this.ctx.drawImage(prStamp, lx - 16, ly - 16);
        }
      }
      this.ctx.restore();
    }

    this.ctx.globalCompositeOperation = "source-over";
    mainCtx.save();
    mainCtx.globalCompositeOperation = "multiply";
    mainCtx.drawImage(this.canvas, 0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
    mainCtx.restore();
  }
}
// =============================================================================
// ASTROSTRATA: REIGNITION — COMPLETE ZERO-DEPENDENCY ENGINE (PART 3 / 5)
// Entity Dynamics, Type-Safe Inventory System, World Generation (Ores 0-84),
// Cellular Fluid Physics, Slime AI, Projectile Systems & Kinematic Player
// =============================================================================

// =============================================================================
// PARTICLES & FLOATING TELEMETRY TEXTS
// =============================================================================
class Particle {
  constructor(x, y, vx, vy, color, size, life, gravity = 0.18) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.color = color;
    this.size = size;
    this.max_life = life;
    this.life = life;
    this.gravity = gravity;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += this.gravity;
    this.life--;
  }

  draw(ctx, camX, camY) {
    if (this.life <= 0) return;
    const sz = Math.max(1, Math.floor(this.size * (this.life / this.max_life)));
    ctx.fillStyle = this.color;
    ctx.fillRect(Math.floor(this.x - camX), Math.floor(this.y - camY), sz, sz);
  }
}

class SlashArc {
  constructor(x, y, angle, radius, color = "#ffd700", life = 12) {
    this.x = x;
    this.y = y;
    this.angle = angle;
    this.radius = radius;
    this.color = color;
    this.life = life;
    this.max_life = life;
  }

  update() {
    this.life--;
  }

  draw(ctx, camX, camY) {
    if (this.life <= 0) return;
    const t = this.life / this.max_life;
    ctx.save();
    ctx.globalAlpha = t * 0.9;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = Math.max(2, 6 * t);
    ctx.beginPath();
    ctx.arc(this.x - camX, this.y - camY, this.radius, this.angle - 0.85, this.angle + 0.85);
    ctx.stroke();
    ctx.restore();
  }
}

class Shockwave {
  constructor(x, y, maxRadius, color = "#5adcff", life = 18) {
    this.x = x;
    this.y = y;
    this.maxRadius = maxRadius;
    this.color = color;
    this.life = life;
    this.max_life = life;
  }

  update() {
    this.life--;
  }

  draw(ctx, camX, camY) {
    if (this.life <= 0) return;
    const progress = 1 - this.life / this.max_life;
    const r = Math.max(4, this.maxRadius * progress);
    ctx.save();
    ctx.globalAlpha = (1 - progress) * 0.85;
    ctx.strokeStyle = this.color;
    ctx.lineWidth = Math.max(1.5, 4 * (1 - progress));
    ctx.beginPath();
    ctx.arc(this.x - camX, this.y - camY, r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }
}

class FloatingText {
  constructor(x, y, text, color, duration = 45) {
    this.x = x;
    this.y = y;
    this.text = text;
    this.color = color;
    this.life = duration;
    this.max_life = duration;
  }

  update() {
    this.y -= 0.65;
    this.life--;
  }

  draw(ctx, camX, camY) {
    const alpha = Math.max(0, Math.min(1, this.life / this.max_life));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    const dx = Math.floor(this.x - camX);
    const dy = Math.floor(this.y - camY);
    ctx.fillStyle = "rgba(8, 10, 16, 0.85)";
    ctx.fillText(this.text, dx + 1, dy + 1);
    ctx.fillStyle = this.color;
    ctx.fillText(this.text, dx, dy);
    ctx.restore();
  }
}

// =============================================================================
// INVENTORY MANAGER (WITH NUMERIC/STRING NORMALIZATION & OVERFLOW GUARDS)
// =============================================================================
class InventoryManager {
  constructor() {
    this.slots = new Array(30).fill(null);
    this.armor = { helmet: null, chest: null, boots: null };
    this.selectedHotbar = 0;
  }

  _match(a, b) {
    if (a === null || a === undefined || b === null || b === undefined) return false;
    return String(a) === String(b);
  }

  canAddItem(item) {
    for (let i = 0; i < 30; i++) {
      if (this.slots[i] === null || this._match(this.slots[i].item, item)) return true;
    }
    return false;
  }

  canCraftRecipe(req, resultItem) {
    if (this.canAddItem(resultItem)) return true;
    // Check if removing exact ingredients will empty at least one slot
    for (const [rk, ramt] of Object.entries(req)) {
      let rem = ramt;
      for (let i = 0; i < 30; i++) {
        const s = this.slots[i];
        if (s && this._match(s.item, rk)) {
          if (s.count <= rem) return true;
          rem -= s.count;
          if (rem <= 0) break;
        }
      }
    }
    return false;
  }

  addItem(item, count = 1) {
    const cleanItem = (!isNaN(item) && BLOCK_DATA[Number(item)]) ? Number(item) : item;
    for (let i = 0; i < 30; i++) {
      if (this.slots[i] && this._match(this.slots[i].item, cleanItem)) {
        this.slots[i].count += count;
        return true;
      }
    }
    for (let i = 0; i < 30; i++) {
      if (this.slots[i] === null) {
        this.slots[i] = { item: cleanItem, count };
        return true;
      }
    }
    return false;
  }

  removeItem(item, count = 1) {
    if (this.countItem(item) < count) return false;
    let remaining = count;
    for (let i = 0; i < 30; i++) {
      if (this.slots[i] && this._match(this.slots[i].item, item)) {
        const take = Math.min(remaining, this.slots[i].count);
        this.slots[i].count -= take;
        remaining -= take;
        if (this.slots[i].count <= 0) this.slots[i] = null;
        if (remaining <= 0) return true;
      }
    }
    return true;
  }

  countItem(item) {
    let sum = 0;
    for (const s of this.slots) {
      if (s && this._match(s.item, item)) sum += s.count;
    }
    return sum;
  }

  getSelected() {
    return this.slots[this.selectedHotbar];
  }
}

// =============================================================================
// WORLD GENERATOR & FLUID CELLULAR AUTOMATA
// =============================================================================
class World {
  constructor(width, height) {
    this.width = width;
    this.height = height;
    this.tiles = Array.from({ length: width }, () => new Array(height).fill(AIR));
    this.surfaceHeights = new Array(width).fill(CRUST_SURFACE);
    this.damage_map = new Map();
    this.lootCaches = new Set();
    this.fluid_tick = 0;
    this.current_planet = "Earth";
  }

  _isSurfaceGround(t) {
    return isTileSolid(t) && t !== WOOD && t !== GLASS && t !== BIO_GLASS && t !== CRYSTAL_GLASS;
  }

  // Precompute surface heights once per world generation
  recomputeSurfaces() {
    for (let x = 0; x < this.width; x++) {
      let found = CRUST_SURFACE;
      for (let y = 0; y < this.height; y++) {
        if (this._isSurfaceGround(this.tiles[x][y])) {
          found = y;
          break;
        }
      }
      this.surfaceHeights[x] = found;
    }
  }

  // Instant O(1) lookup during rendering
  getSurfaceY(tx) {
    if (tx < 0 || tx >= this.width) return CRUST_SURFACE;
    return this.surfaceHeights[tx];
  }

  _spawnVein(oreId, minY, maxY, count, size, validHosts) {
    for (let i = 0; i < count; i++) {
      let vx = 3 + Math.floor(Math.random() * (this.width - 6));
      let vy = minY + Math.floor(Math.random() * (maxY - minY));
      for (let s = 0; s < size; s++) {
        if (vx >= 0 && vx < this.width && vy >= 0 && vy < this.height) {
          if (validHosts.includes(this.tiles[vx][vy])) {
            this.tiles[vx][vy] = oreId;
          }
        }
        vx += (Math.random() < 0.5 ? -1 : 1);
        vy += (Math.random() < 0.5 ? -1 : 1);
      }
    }
  }

  _carveCaves(count = 16, length = 55, minY = 35, maxY = 135) {
    for (let c = 0; c < count; c++) {
      let cx = 10 + Math.floor(Math.random() * (this.width - 20));
      let cy = minY + Math.floor(Math.random() * (maxY - minY));
      for (let l = 0; l < length; l++) {
        const radius = Math.random() < 0.4 ? 1 : 2;
        for (let dx = -radius; dx <= radius; dx++) {
          for (let dy = -radius; dy <= radius; dy++) {
            const tx = cx + dx;
            const ty = cy + dy;
            if (tx >= 1 && tx < this.width - 1 && ty >= minY && ty < this.height - 2) {
              if (![INNER_CORE_METAL, CORE_CRYSTAL].includes(this.tiles[tx][ty])) {
                this.tiles[tx][ty] = AIR;
              }
            }
          }
        }
        cx += Math.floor(Math.random() * 3) - 1;
        cy += Math.floor(Math.random() * 3) - 1;
      }
    }
  }

  _spawnStructures(count = 8, minY = 35, maxY = 125) {
    for (let i = 0; i < count; i++) {
      const rx = 10 + Math.floor(Math.random() * (this.width - 24));
      const surfAtRx = this.surfaceHeights[rx] || CRUST_SURFACE;
      const safeMinY = Math.max(minY, surfAtRx + 7);
      if (safeMinY >= maxY - 2) continue;
      const ry = safeMinY + Math.floor(Math.random() * (maxY - safeMinY));
      const w = 7 + Math.floor(Math.random() * 5);
      const h = 5 + Math.floor(Math.random() * 3);

      const stType = ["ancient_shrine", "abandoned_lab", "dungeon_room"][Math.floor(Math.random() * 3)];
      const wallBlock = (stType === "ancient_shrine") ? MARBLE_BLOCK : (stType === "abandoned_lab") ? TECH_PLATING : STONE_BRICKS;
      const pillarBlock = (stType === "ancient_shrine") ? STONE_PILLAR : (stType === "abandoned_lab") ? IRON_BARS : BASALT_BRICKS;
      const lightBlock = (stType === "ancient_shrine") ? LANTERN : (stType === "abandoned_lab") ? NEON_LAMP : TORCH;

      for (let dx = 0; dx < w; dx++) {
        for (let dy = 0; dy < h; dy++) {
          const tx = rx + dx;
          const ty = ry + dy;
          if (tx >= 0 && tx < this.width && ty >= 0 && ty < this.height) {
            if (dx === 0 || dx === w - 1 || dy === 0 || dy === h - 1) {
              this.tiles[tx][ty] = wallBlock;
            } else {
              this.tiles[tx][ty] = AIR;
            }
          }
        }
      }

      this.tiles[rx + Math.floor(w / 2)][ry + 1] = lightBlock;
      if (w >= 8) {
        for (let dy = 1; dy < h - 1; dy++) {
          this.tiles[rx + 2][ry + dy] = pillarBlock;
          this.tiles[rx + w - 3][ry + dy] = pillarBlock;
        }
      }

      const floorY = ry + h - 2;
      const midX = rx + Math.floor(w / 2);
      this.tiles[midX][floorY] = WORKBENCH;
      this.tiles[midX - 1][floorY] = WOOD_CHAIR;
      this.tiles[midX + 1][floorY] = CHEST;
      this.lootCaches.add(`${midX + 1},${floorY}`);
    }
  }

  generate(planetName = "Earth") {
    this.current_planet = planetName;
    this.damage_map.clear();
    this.lootCaches.clear();
    this.tiles = Array.from({ length: this.width }, () => new Array(this.height).fill(AIR));

    if (planetName === "Earth") {
      this._generateEarth();
    } else {
      this._generateExtraterrestrial(planetName);
    }

    this.recomputeSurfaces();
  }

  _generateEarth() {
    const heights = [];
    for (let x = 0; x < this.width; x++) {
      const h = Math.floor(CRUST_SURFACE + Math.sin(x * 0.12) * 5 + Math.sin(x * 0.04) * 7);
      heights.push(h);
    }
    this.surfaceHeights = heights.slice();

    for (let x = 0; x < this.width; x++) {
      const g = heights[x];
      for (let y = g; y < this.height; y++) {
        const noise = Math.floor(Math.sin(x * 0.4 + y * 0.2) * 2.5);
        if (y === g) this.tiles[x][y] = GRASS;
        else if (y < g + 5) this.tiles[x][y] = DIRT;
        else if (y < CRUST_BOTTOM + noise) this.tiles[x][y] = STONE;
        else if (y < UPPER_MANTLE_BOTTOM + noise) this.tiles[x][y] = (x + y) % 3 !== 0 ? PERIDOTITE : BASALT;
        else if (y < LOWER_MANTLE_BOTTOM + noise) this.tiles[x][y] = ((x ^ y) % 4 === 0) ? MAGMA_STONE : BASALT;
        else if (y < OUTER_CORE_BOTTOM + noise) this.tiles[x][y] = ((x + y) % 2 === 0) ? MOLTEN_CORE : MAGMA_STONE;
        else this.tiles[x][y] = (Math.random() < 0.22) ? CORE_CRYSTAL : INNER_CORE_METAL;
      }
    }

    this._carveCaves(16, 55, 35, 135);

    // Standard Veins
    this._spawnVein(COAL_ORE, 30, 80, 45, 10, [STONE, DIRT]);
    this._spawnVein(IRON_ORE, 35, 90, 36, 8, [STONE, BASALT]);
    this._spawnVein(GOLD_ORE, 45, 105, 24, 7, [STONE, PERIDOTITE]);
    this._spawnVein(DIAMOND_ORE, 55, 115, 18, 6, [PERIDOTITE, BASALT]);
    this._spawnVein(OBSIDIAN, 70, 130, 20, 9, [BASALT, MAGMA_STONE]);
    this._spawnVein(LAVA, 85, 140, 15, 11, [MAGMA_STONE, MOLTEN_CORE, AIR]);

    // Expanded Biome Veins & Deep Earth Ores
    this._spawnVein(BIOLUME_MOSS, 30, 58, 28, 8, [DIRT, STONE]);
    this._spawnVein(COBALT_ORE, 38, 88, 30, 8, [STONE, PERIDOTITE, BASALT]);
    this._spawnVein(AMETHYST_CLUSTER, 48, 105, 22, 7, [STONE, PERIDOTITE]);
    this._spawnVein(URANIUM_ORE, 62, 120, 20, 7, [PERIDOTITE, BASALT, MAGMA_STONE]);
    this._spawnVein(AETHERIUM_ORE, 85, 145, 16, 6, [BASALT, MAGMA_STONE, MOLTEN_CORE]);

    this._spawnStructures(9, 38, 115);

    const centerX = Math.floor(this.width / 2);
    for (let x = 2; x < this.width - 3; x++) {
      // Keep an open meadow around world center so player never spawns in a tree canopy
      if (Math.abs(x - centerX) <= 3) continue;
      const g = heights[x];
      if (x % 6 === 3 && g > 10 && this.tiles[x][g] === GRASS) {
        const trunk = 4 + Math.floor(Math.random() * 3);
        for (let th = 1; th <= trunk; th++) this.tiles[x][g - th] = WOOD;
        for (let lx = x - 2; lx <= x + 2; lx++) {
          for (let ly = g - trunk - 2; ly <= g - trunk; ly++) {
            if (lx >= 0 && lx < this.width && ly >= 0 && ly < this.height && this.tiles[lx][ly] === AIR) {
              this.tiles[lx][ly] = LEAVES;
            }
          }
        }
      }
    }
  }

  _generateExtraterrestrial(pName) {
    const pdata = PLANET_DATA[pName] || PLANET_DATA["Moon"];
    const surfBid = pdata.surface_block;
    const baseBid = pdata.base_block;
    const oreBid = pdata.ore_block;

    const heights = [];
    for (let x = 0; x < this.width; x++) {
      heights.push(Math.floor(CRUST_SURFACE + Math.sin(x * 0.18) * 6 + Math.cos(x * 0.05) * 5));
    }
    this.surfaceHeights = heights.slice();

    for (let x = 0; x < this.width; x++) {
      const g = heights[x];
      for (let y = g; y < this.height; y++) {
        if (y < g + 4) this.tiles[x][y] = surfBid;
        else this.tiles[x][y] = baseBid;
      }
    }

    this._carveCaves(14, 45, 35, 140);
    this._spawnVein(oreBid, 35, 140, 40, 9, [baseBid, surfBid]);
    this._spawnVein(DIAMOND_ORE, 55, 145, 16, 6, [baseBid]);
    this._spawnVein(URANIUM_ORE, 75, 150, 14, 6, [baseBid]);
    this._spawnStructures(6, 36, 120);
  }

  getTile(x, y) {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) return this.tiles[x][y];
    return STONE;
  }

  setTile(x, y, tile) {
    if (x >= 0 && x < this.width && y >= 0 && y < this.height) {
      this.tiles[x][y] = tile;
      this.damage_map.delete(`${x},${y}`);
      if (tile !== CHEST) {
        this.lootCaches.delete(`${x},${y}`);
      }

      // Recalculate surface height for this specific column if near surface
      if (y <= this.surfaceHeights[x] + 2) {
        let found = CRUST_SURFACE;
        for (let cy = 0; cy < this.height; cy++) {
          if (this._isSurfaceGround(this.tiles[x][cy])) {
            found = cy;
            break;
          }
        }
        this.surfaceHeights[x] = found;
      }
    }
  }

  updateLiquids(particles, sound) {
    this.fluid_tick++;
    if (this.fluid_tick % 8 !== 0) return;

    for (let y = this.height - 2; y >= 1; y--) {
      for (let x = 1; x < this.width - 1; x++) {
        if (this.tiles[x][y] === LAVA) {
          for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
            const nb = this.getTile(nx, ny);
            if ([WOOD, LEAVES, PLANKS, BOOKSHELF, WORKBENCH, WOOD_TABLE, WOOD_CHAIR].includes(nb)) {
              if (Math.random() < 0.35) {
                this.setTile(nx, ny, AIR);
                sound.play("burn");
              }
            }
          }

          if (this.tiles[x][y + 1] === AIR) {
            this.tiles[x][y + 1] = LAVA;
            this.tiles[x][y] = AIR;
          } else if (this.tiles[x - 1][y] === AIR) {
            this.tiles[x - 1][y] = LAVA;
            this.tiles[x][y] = AIR;
          } else if (this.tiles[x + 1][y] === AIR) {
            this.tiles[x + 1][y] = LAVA;
            this.tiles[x][y] = AIR;
          }
        }
      }
    }
  }

  static getLayerInfo(tileY, tileX, world) {
    const planetName = world ? world.current_planet : "Earth";
    const surfY = world ? world.getSurfaceY(tileX) : CRUST_SURFACE;

    if (planetName !== "Earth") {
      const pdata = PLANET_DATA[planetName] || PLANET_DATA["Moon"];
      const depth = Math.max(0, Math.floor((tileY - surfY) * 12));
      return { name: pdata.name, depth, temp: "Alien Lithosphere", pressure: pdata.hazard };
    }

    // Above or at ground level
    if (tileY <= surfY) {
      return { name: "Atmosphere", depth: 0, temp: "22 C", pressure: "1.0 atm" };
    }
    if (tileY < CRUST_BOTTOM) {
      const d = Math.floor((tileY - surfY) * 13);
      return { name: "Crust", depth: d, temp: `${25 + Math.floor(d * 0.07)} C`, pressure: `${(d * 0.0003).toFixed(2)} GPa` };
    }
    if (tileY < UPPER_MANTLE_BOTTOM) {
      const d = 350 + Math.floor((tileY - CRUST_BOTTOM) * 14.2);
      return { name: "Upper Mantle", depth: d, temp: `${500 + Math.floor((d - 350) * 1.5)} C`, pressure: `${(10 + (d - 350) * 0.03).toFixed(1)} GPa` };
    }
    if (tileY < LOWER_MANTLE_BOTTOM) {
      const d = 750 + Math.floor((tileY - UPPER_MANTLE_BOTTOM) * 15.6);
      return { name: "Lower Mantle", depth: d, temp: `${1100 + Math.floor((d - 750) * 1.8)} C`, pressure: `${(24 + (d - 750) * 0.15).toFixed(1)} GPa` };
    }
    if (tileY < OUTER_CORE_BOTTOM) {
      const d = 1200 + Math.floor((tileY - LOWER_MANTLE_BOTTOM) * 14.8);
      return { name: "Outer Core (Molten)", depth: d, temp: `${2800 + Math.floor((d - 1200) * 3.4)} C`, pressure: `${(135 + (d - 1200) * 0.45).toFixed(1)} GPa` };
    }
    const d = 1550 + Math.floor((tileY - OUTER_CORE_BOTTOM) * 18.2);
    return { name: "Inner Core (Solid)", depth: d, temp: `${5400 + Math.floor((d - 1550) * 1.2)} C`, pressure: `${(330 + (d - 1550) * 0.6).toFixed(1)} GPa` };
  }
} // end of class World

// =============================================================================
// ENTITIES: ENEMIES, PROJECTILES & KINEMATIC PLAYER
// =============================================================================
class SlimeEnemy {
  constructor(x, y, etype = "Crust", planetTier = 0) {
    this.x = x;
    this.y = y;
    this.w = 28;
    this.h = 22;
    this.vx = 0;
    this.vy = 0;
    this.type = etype;
    this.planetTier = planetTier;
    const tierScale = 1 + planetTier * 0.28;
    const baseHp = (etype === "Crust") ? 35 : (etype === "Mantle") ? 90 : 220;
    const baseDmg = (etype === "Crust") ? 12 : (etype === "Mantle") ? 24 : 45;
    this.max_hp = Math.round(baseHp * tierScale);
    this.hp = this.max_hp;
    this.damage = Math.round(baseDmg * (1 + planetTier * 0.16));
    this.color = (etype === "Crust") ? "#50c864" : (etype === "Mantle") ? "#dc5a28" : "#fff078";
    this.jumpTimer = Math.floor(Math.random() * 60) + 30;
    this.onGround = false;
    this.hitFlash = 0;
    this.chillTimer = 0;
    this.squash = 1.0;
    this.facing = 1;
    this.xpValue = this.max_hp;
  }

  _isSolid(world, tx, ty) {
    return isTileSolid(world.getTile(tx, ty));
  }

  rollDrop(planetName) {
    if (planetName !== "Earth" && PLANET_DATA[planetName]) {
      const ore = BLOCK_DATA[PLANET_DATA[planetName].ore_block]?.drop;
      if (ore && Math.random() < 0.75) return [ore, 1 + Math.floor(Math.random() * 2)];
    }
    if (this.type === "Core") {
      return Math.random() < 0.5 ? ["Core Metal", 1] : ["Hyper-Shield Flask", 1];
    }
    if (this.type === "Mantle") {
      return Math.random() < 0.5 ? ["Amethyst", 1] : ["Gold Ore", 1];
    }
    const r = Math.random();
    if (r < 0.35) return ["Coal", 2];
    if (r < 0.55) return ["Health Potion", 1];
    if (r < 0.7) return ["Iron Ore", 1];
    return null;
  }

  update(world, player) {
    if (this.hitFlash > 0) this.hitFlash--;
    if (this.chillTimer > 0) this.chillTimer--;
    this.squash += (1.0 - this.squash) * 0.2;

    const chillMult = this.chillTimer > 0 ? 0.5 : 1.0;
    this.vy = Math.min(9, this.vy + 0.35);
    this.jumpTimer--;
    if (this.jumpTimer <= 0 && this.onGround) {
      this.jumpTimer = Math.floor(Math.random() * 55) + 35;
      this.vy = -7.2;
      this.facing = player.x > this.x ? 1 : -1;
      this.vx = this.facing * (2.1 + Math.random()) * chillMult;
      this.squash = 0.78;
    }

    if (this.onGround) this.vx *= 0.82;

    this.x += this.vx;
    this.x = Math.max(TILE_SIZE, Math.min(this.x, (world.width - 2) * TILE_SIZE));
    const left = Math.floor(this.x / TILE_SIZE);
    const right = Math.floor((this.x + this.w - 1) / TILE_SIZE);
    const top = Math.floor(this.y / TILE_SIZE);
    const bottom = Math.floor((this.y + this.h - 1) / TILE_SIZE);

    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (this._isSolid(world, tx, ty)) {
          if (this.vx > 0) this.x = tx * TILE_SIZE - this.w;
          else if (this.vx < 0) this.x = (tx + 1) * TILE_SIZE;
          this.vx = -this.vx * 0.5;
        }
      }
    }

    const wasOnGround = this.onGround;
    this.y += this.vy;
    this.onGround = false;
    const vLeft = Math.floor(this.x / TILE_SIZE);
    const vRight = Math.floor((this.x + this.w - 1) / TILE_SIZE);
    const vTop = Math.floor(this.y / TILE_SIZE);
    const vBottom = Math.floor(this.vy < 0 ? (this.y + this.h - 1) / TILE_SIZE : (this.y + this.h) / TILE_SIZE);

    for (let ty = vTop; ty <= vBottom; ty++) {
      for (let tx = vLeft; tx <= vRight; tx++) {
        if (this._isSolid(world, tx, ty)) {
          if (this.vy > 0) {
            this.y = ty * TILE_SIZE - this.h;
            this.onGround = true;
            if (!wasOnGround) this.squash = 1.28;
          } else if (this.vy < 0) {
            this.y = (ty + 1) * TILE_SIZE;
          }
          this.vy = 0;
        }
      }
    }
  }

  draw(ctx, camX, camY) {
    const dx = Math.floor(this.x - camX);
    const dy = Math.floor(this.y - camY);
    const rx = (this.w / 2) * this.squash;
    const ry = (this.h / 2) / this.squash;
    const cy = dy + this.h - ry;

    ctx.fillStyle = this.hitFlash > 0 ? "#ffffff" : this.chillTimer > 0 ? "#7de8ff" : this.color;
    ctx.beginPath();
    ctx.ellipse(dx + this.w / 2, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight
    ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
    ctx.beginPath();
    ctx.ellipse(dx + this.w / 2 - 4, cy - ry * 0.45, rx * 0.4, ry * 0.22, -0.2, 0, Math.PI * 2);
    ctx.fill();

    const eyeShift = this.facing > 0 ? 3 : -3;
    ctx.fillStyle = "#10141c";
    ctx.fillRect(dx + 8 + eyeShift, cy - 3, 3, 4);
    ctx.fillRect(dx + 16 + eyeShift, cy - 3, 3, 4);

    if (this.hp < this.max_hp) {
      const pct = Math.max(0, this.hp / this.max_hp);
      ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
      ctx.fillRect(dx - 2, dy - 9, 32, 5);
      ctx.fillStyle = COLOR_HP;
      ctx.fillRect(dx - 2, dy - 9, Math.floor(32 * pct), 5);
    }
  }
}

class WispEnemy {
  constructor(x, y, etype = "Crust", planetTier = 0) {
    this.x = x;
    this.y = y;
    this.w = 24;
    this.h = 24;
    this.vx = 0;
    this.vy = 0;
    this.type = etype;
    this.planetTier = planetTier;
    const tierScale = 1 + planetTier * 0.25;
    this.max_hp = Math.round((etype === "Core" ? 160 : etype === "Mantle" ? 75 : 32) * tierScale);
    this.hp = this.max_hp;
    this.damage = Math.round((etype === "Core" ? 36 : etype === "Mantle" ? 20 : 11) * (1 + planetTier * 0.15));
    this.color = etype === "Core" ? "#ff47b5" : etype === "Mantle" ? "#b84dff" : "#38e8ff";
    this.phase = Math.random() * Math.PI * 2;
    this.hitFlash = 0;
    this.chillTimer = 0;
    this.xpValue = Math.round(this.max_hp * 1.25);
  }

  rollDrop(planetName) {
    if (planetName !== "Earth" && PLANET_DATA[planetName]) {
      const ore = BLOCK_DATA[PLANET_DATA[planetName].ore_block]?.drop;
      if (ore) return [ore, 1];
    }
    const r = Math.random();
    if (r < 0.35) return ["Amethyst", 1];
    if (r < 0.7) return [TORCH, 3];
    return ["Health Potion", 1];
  }

  update(world, player) {
    if (this.hitFlash > 0) this.hitFlash--;
    if (this.chillTimer > 0) this.chillTimer--;
    this.phase += 0.08;

    const chillMult = this.chillTimer > 0 ? 0.5 : 1.0;
    const px = player.x + player.w / 2;
    const py = player.y + player.h / 2 - 8;
    const cx = this.x + this.w / 2;
    const cy = this.y + this.h / 2;
    const ang = Math.atan2(py - cy, px - cx);
    const speed = 1.65 * chillMult;

    this.vx += (Math.cos(ang) * speed - this.vx) * 0.08;
    this.vy += (Math.sin(ang) * speed + Math.sin(this.phase) * 0.9 - this.vy) * 0.08;
    this.x = Math.max(TILE_SIZE, Math.min(this.x + this.vx, (world.width - 2) * TILE_SIZE));
    this.y = Math.max(TILE_SIZE, Math.min(this.y + this.vy, (world.height - 3) * TILE_SIZE));
  }

  draw(ctx, camX, camY) {
    const cx = Math.floor(this.x + this.w / 2 - camX);
    const cy = Math.floor(this.y + this.h / 2 - camY);
    const pulse = 1 + Math.sin(this.phase * 2) * 0.14;

    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = this.hitFlash > 0 ? "#ffffff" : this.chillTimer > 0 ? "#82e1ff" : this.color;
    ctx.beginPath();
    ctx.arc(cx, cy, 16 * pulse, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalAlpha = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(cx, cy, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    if (this.hp < this.max_hp) {
      const pct = Math.max(0, this.hp / this.max_hp);
      ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
      ctx.fillRect(cx - 14, cy - 20, 28, 4);
      ctx.fillStyle = COLOR_HP;
      ctx.fillRect(cx - 14, cy - 20, Math.floor(28 * pct), 4);
    }
  }
}

class SpitterEnemy extends SlimeEnemy {
  constructor(x, y, etype = "Mantle", planetTier = 0) {
    super(x, y, etype, planetTier);
    this.w = 30;
    this.h = 28;
    this.max_hp = Math.round(this.max_hp * 1.15);
    this.hp = this.max_hp;
    this.color = etype === "Core" ? "#ff3870" : "#ff8833";
    this.shootTimer = 90 + Math.floor(Math.random() * 50);
    this.xpValue = Math.round(this.max_hp * 1.3);
  }

  rollDrop(planetName) {
    if (planetName !== "Earth" && PLANET_DATA[planetName]) {
      const ore = BLOCK_DATA[PLANET_DATA[planetName].ore_block]?.drop;
      if (ore) return [ore, 2];
    }
    return Math.random() < 0.5 ? ["Coal", 3] : ["Cobalt Ore", 1];
  }

  update(world, player, projectiles, sound) {
    super.update(world, player);
    if (this.chillTimer > 0) return;

    this.shootTimer--;
    const dist = Math.hypot(player.x - this.x, player.y - this.y);
    if (this.shootTimer <= 0 && dist < 380 && projectiles) {
      this.shootTimer = 115 + Math.floor(Math.random() * 40);
      projectiles.push(new Projectile(
        this.x + this.w / 2,
        this.y + this.h / 2,
        player.x + player.w / 2,
        player.y + player.h / 2,
        Math.max(8, Math.round(this.damage * 0.75)),
        "enemy_bolt",
        { fromEnemy: true }
      ));
      if (sound) sound.play("enemy_shoot");
    }
  }

  draw(ctx, camX, camY) {
    const dx = Math.floor(this.x - camX);
    const dy = Math.floor(this.y - camY);
    ctx.fillStyle = this.hitFlash > 0 ? "#ffffff" : this.chillTimer > 0 ? "#7de8ff" : this.color;
    ctx.fillRect(dx + 2, dy + 4, this.w - 4, this.h - 4);
    ctx.fillStyle = "#221826";
    ctx.fillRect(dx + 6, dy + 8, this.w - 12, 8);
    // Glowing telegraph core before firing
    ctx.fillStyle = this.shootTimer < 24 ? "#ffea47" : "#ff4d6d";
    ctx.fillRect(dx + this.w / 2 - 4, dy + 10, 8, 5);

    if (this.hp < this.max_hp) {
      const pct = Math.max(0, this.hp / this.max_hp);
      ctx.fillStyle = "rgba(0, 0, 0, 0.78)";
      ctx.fillRect(dx - 2, dy - 9, 34, 5);
      ctx.fillStyle = COLOR_HP;
      ctx.fillRect(dx - 2, dy - 9, Math.floor(34 * pct), 5);
    }
  }
}

class GuardianBoss extends SlimeEnemy {
  constructor(x, y, etype = "Mantle", planetTier = 0, name = "Strata Leviathan") {
    super(x, y, etype, planetTier);
    this.boss = true;
    this.name = name;
    this.w = 48;
    this.h = 44;
    this.max_hp = Math.round((etype === "Core" ? 680 : 320) * (1 + planetTier * 0.3));
    this.hp = this.max_hp;
    this.damage = Math.round((etype === "Core" ? 52 : 28) * (1 + planetTier * 0.16));
    this.color = etype === "Core" ? "#ff3366" : "#a84dff";
    this.volleyTimer = 110;
    this.xpValue = Math.round(this.max_hp * 1.6);
  }

  rollDrop(planetName) {
    if (planetName !== "Earth" && PLANET_DATA[planetName]) {
      const ore = BLOCK_DATA[PLANET_DATA[planetName].ore_block]?.drop;
      if (ore) return [ore, 4];
    }
    return this.type === "Core" ? ["Core Shard", 2] : ["Diamond", 2];
  }

  update(world, player, projectiles, sound) {
    super.update(world, player);
    if (this.chillTimer > 0) return;

    this.volleyTimer--;
    const dist = Math.hypot(player.x - this.x, player.y - this.y);
    if (this.volleyTimer <= 0 && dist < 440 && projectiles) {
      this.volleyTimer = 110;
      const cx = this.x + this.w / 2;
      const cy = this.y + this.h / 2;
      const baseAng = Math.atan2((player.y + player.h / 2) - cy, (player.x + player.w / 2) - cx);
      for (const off of [-0.22, 0, 0.22]) {
        const tx = cx + Math.cos(baseAng + off) * 120;
        const ty = cy + Math.sin(baseAng + off) * 120;
        projectiles.push(new Projectile(cx, cy, tx, ty, Math.max(10, Math.round(this.damage * 0.65)), "enemy_bolt", { fromEnemy: true }));
      }
      if (sound) sound.play("enemy_shoot");
    }
  }

  draw(ctx, camX, camY) {
    const dx = Math.floor(this.x - camX);
    const dy = Math.floor(this.y - camY);
    const rx = (this.w / 2) * this.squash;
    const ry = (this.h / 2) / this.squash;
    const cy = dy + this.h - ry;

    ctx.save();
    ctx.strokeStyle = "#ffd700";
    ctx.lineWidth = 2.5;
    ctx.fillStyle = this.hitFlash > 0 ? "#ffffff" : this.chillTimer > 0 ? "#7de8ff" : this.color;
    ctx.beginPath();
    ctx.ellipse(dx + this.w / 2, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Crown spikes
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(dx + 12, cy - ry - 5, 5, 6);
    ctx.fillRect(dx + 22, cy - ry - 8, 5, 9);
    ctx.fillRect(dx + 32, cy - ry - 5, 5, 6);

    const eyeShift = this.facing > 0 ? 4 : -4;
    ctx.fillStyle = "#ffd700";
    ctx.fillRect(dx + 14 + eyeShift, cy - 6, 5, 6);
    ctx.fillRect(dx + 29 + eyeShift, cy - 6, 5, 6);
    ctx.restore();
  }
}

class Projectile {
  constructor(x, y, tx, ty, damage, ptype = "magic", opts = {}) {
    this.x = x;
    this.y = y;
    this.damage = damage;
    this.type = ptype;
    this.fromEnemy = !!opts.fromEnemy;
    this.pierce = !!opts.pierce;
    this.blastRadius = opts.blastRadius || 0;
    this.chill = (ptype === "ice");
    this.hitTargets = new Set();
    this.life = opts.life || (ptype === "enemy_bolt" ? 110 : 75);
    const ang = Math.atan2(ty - y, tx - x);
    const speed = (ptype === "dynamite") ? 8.0 : (ptype === "pulse") ? 13.0 : (ptype === "enemy_bolt") ? 6.2 : 9.5;
    this.vx = Math.cos(ang) * speed;
    this.vy = Math.sin(ang) * speed - ((ptype === "dynamite") ? 2.5 : 0);
  }

  update(enemies = []) {
    if (this.type === "homing" && !this.fromEnemy && enemies.length > 0) {
      let best = null;
      let bestD = 360;
      for (const e of enemies) {
        const d = Math.hypot((e.x + e.w / 2) - this.x, (e.y + e.h / 2) - this.y);
        if (d < bestD) {
          bestD = d;
          best = e;
        }
      }
      if (best) {
        const targetAng = Math.atan2((best.y + best.h / 2) - this.y, (best.x + best.w / 2) - this.x);
        const speed = Math.hypot(this.vx, this.vy) || 9.5;
        const curAng = Math.atan2(this.vy, this.vx);
        let diff = targetAng - curAng;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        const nextAng = curAng + Math.max(-0.14, Math.min(0.14, diff));
        this.vx = Math.cos(nextAng) * speed;
        this.vy = Math.sin(nextAng) * speed;
      }
    }

    this.x += this.vx;
    this.y += this.vy;
    if (this.type === "dynamite") this.vy += 0.22;
    this.life--;
  }

  draw(ctx, camX, camY) {
    const px = Math.floor(this.x - camX);
    const py = Math.floor(this.y - camY);
    if (this.type === "dynamite") {
      ctx.fillStyle = "#dc3232";
      ctx.fillRect(px - 4, py - 4, 8, 8);
      ctx.fillStyle = (this.life % 6 < 3) ? "#ffd700" : "#ff6e19";
      ctx.fillRect(px - 1, py - 7, 3, 3);
    } else if (this.type === "arrow") {
      ctx.strokeStyle = "#e6c88c";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(px - this.vx * 1.2, py - this.vy * 1.2);
      ctx.lineTo(px, py);
      ctx.stroke();
    } else if (this.type === "pulse") {
      ctx.strokeStyle = "#5adcff";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(px - this.vx * 1.3, py - this.vy * 1.3);
      ctx.lineTo(px, py);
      ctx.stroke();
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px - this.vx * 0.9, py - this.vy * 0.9);
      ctx.lineTo(px, py);
      ctx.stroke();
    } else if (this.type === "enemy_bolt") {
      ctx.fillStyle = "#ff2e63";
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffd166";
      ctx.beginPath();
      ctx.arc(px, py, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = (this.type === "ice") ? "#82e1ff" : (this.type === "homing") ? "#c864ff" : COLOR_CYAN;
      ctx.beginPath();
      ctx.arc(px, py, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(px, py, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

class Player {
  constructor(x, y, chosenClass = "Warrior") {
    this.x = x;
    this.y = y;
    this.w = 20;
    this.h = 42;
    this.vx = 0.0;
    this.vy = 0.0;
    this.onGround = false;
    this.facingRight = true;
    this.inLava = false;

    this.pClass = chosenClass;
    const stats = CLASSES[chosenClass] || CLASSES["Warrior"];
    this.max_hp = stats.hp;
    this.hp = this.max_hp;
    this.base_damage = stats.dmg;
    this.move_speed = stats.speed;
    this.mine_mult = stats.mine_speed;
    this.color = stats.color;

    this.level = 1;
    this.xp = 0;
    this.xp_next = 100;
    this.inv = new InventoryManager();

    this.energy = 100;
    this.max_energy = 100;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.airJumps = 1;
    this.maxAirJumps = 1;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.dashDir = 1;
    this.afterimages = [];
    this.jumpHeldLast = false;
    this.warpCooldown = 0;

    this.animTick = 0;
    this.walkPhase = 0.0;
    this.isMoving = false;
    this.attackCooldown = 0;
    this.swingAnim = 0;
    this.speedBuffTimer = 0;
    this.invulnTimer = 0;
  }

  addXp(amt, floatTexts, sound) {
    this.xp += amt;
    floatTexts.push(new FloatingText(this.x + 10, this.y - 10, `+${amt} XP`, COLOR_EXP));
    while (this.xp >= this.xp_next) {
      this.xp -= this.xp_next;
      this.level++;
      this.xp_next = Math.floor(this.xp_next * 1.45);
      this.max_hp += 18;
      this.hp = this.max_hp;
      this.energy = this.max_energy;
      this.base_damage += 4;
      this.mine_mult += 0.15;
      sound.play("level_up");
      floatTexts.push(new FloatingText(this.x + 10, this.y - 28, "LEVEL UP!", COLOR_GOLD, 70));
    }
  }

  triggerDash(keys, sound, particles) {
    if (this.dashCooldown > 0 || this.dashTimer > 0) return false;
    const cost = this.pClass === "Ranger" ? 25 : 35;
    if (this.energy < cost) return false;

    this.energy -= cost;
    if (keys["KeyA"] || keys["ArrowLeft"]) this.dashDir = -1;
    else if (keys["KeyD"] || keys["ArrowRight"]) this.dashDir = 1;
    else this.dashDir = this.facingRight ? 1 : -1;

    this.facingRight = this.dashDir > 0;
    this.dashTimer = 10;
    this.dashCooldown = 22;
    this.invulnTimer = Math.max(this.invulnTimer, 12);
    if (sound) sound.play("dash");
    if (particles) {
      for (let i = 0; i < 10; i++) {
        particles.push(new Particle(
          this.x + this.w / 2,
          this.y + this.h / 2,
          -this.dashDir * (2 + Math.random() * 3),
          (Math.random() - 0.5) * 2.5,
          COLOR_CYAN,
          4,
          16,
          0.04
        ));
      }
    }
    return true;
  }

  update(world, keys, sound, particles) {
    this.animTick++;
    if (this.dashCooldown > 0) this.dashCooldown--;
    if (this.warpCooldown > 0) this.warpCooldown--;
    if (this.attackCooldown > 0) this.attackCooldown--;
    if (this.swingAnim > 0) this.swingAnim--;

    const regen = this.pClass === "Mage" ? 0.74 : 0.55;
    this.energy = Math.min(this.max_energy, this.energy + regen);

    for (let i = this.afterimages.length - 1; i >= 0; i--) {
      this.afterimages[i].life--;
      if (this.afterimages[i].life <= 0) this.afterimages.splice(i, 1);
    }

    this.inLava = false;
    const tx = Math.floor((this.x + this.w / 2) / TILE_SIZE);
    const ty = Math.floor((this.y + this.h / 2) / TILE_SIZE);
    if (world.getTile(tx, ty) === LAVA) this.inLava = true;

    let speedFactor = this.inLava ? 0.45 : 1.0;
    if (this.speedBuffTimer > 0) {
      this.speedBuffTimer--;
      speedFactor *= 1.45;
    }

    const pGrav = (this.inv.countItem("Gravity Stabilizer") > 0) ? 0.42 : (PLANET_DATA[world.current_planet]?.gravity || 0.42);
    const jumpHeld = !!(keys["KeyW"] || keys["Space"] || keys["ArrowUp"]);

    if (this.onGround) {
      this.coyoteTimer = 8;
      this.airJumps = this.maxAirJumps;
    } else if (this.coyoteTimer > 0) {
      this.coyoteTimer--;
    }

    if (jumpHeld && !this.jumpHeldLast) {
      this.jumpBufferTimer = 8;
    } else if (this.jumpBufferTimer > 0) {
      this.jumpBufferTimer--;
    }

    if (!jumpHeld && this.jumpHeldLast && this.vy < -3.0 && !this.inLava) {
      this.vy *= 0.58;
    }
    this.jumpHeldLast = jumpHeld;

    if (this.dashTimer > 0) {
      this.dashTimer--;
      this.vx = this.dashDir * 11.5;
      this.vy *= 0.25;
      this.isMoving = true;
      this.afterimages.push({ x: this.x, y: this.y, facingRight: this.facingRight, life: 10 });
    } else {
      let targetVx = 0;
      this.isMoving = false;
      if (keys["KeyA"] || keys["ArrowLeft"]) {
        targetVx = -this.move_speed * speedFactor;
        this.facingRight = false;
        this.isMoving = true;
      }
      if (keys["KeyD"] || keys["ArrowRight"]) {
        targetVx = this.move_speed * speedFactor;
        this.facingRight = true;
        this.isMoving = true;
      }
      this.vx += (targetVx - this.vx) * 0.26;

      if (this.jumpBufferTimer > 0) {
        if (this.coyoteTimer > 0) {
          this.vy = -8.2 * Math.sqrt(pGrav / 0.42);
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          sound.play("jump");
        } else if (this.inLava) {
          this.vy = -3.2;
          this.jumpBufferTimer = 0;
        } else if (this.airJumps > 0 && this.energy >= 30) {
          this.airJumps--;
          this.energy -= 30;
          this.vy = -7.8 * Math.sqrt(pGrav / 0.42);
          this.jumpBufferTimer = 0;
          sound.play("jump", 0.14);
          if (particles) {
            for (let i = 0; i < 8; i++) {
              particles.push(new Particle(
                this.x + this.w / 2,
                this.y + this.h,
                (Math.random() - 0.5) * 3.5,
                1.5 + Math.random() * 2,
                COLOR_CYAN,
                4,
                15
              ));
            }
          }
        }
      } else if (jumpHeld && this.inLava) {
        this.vy = -3.2;
      }

      this.vy += this.inLava ? 0.16 : pGrav;
      this.vy = Math.min(this.inLava ? 4.2 : 13.0, this.vy);
    }

    if (this.isMoving && this.onGround) this.walkPhase += 0.25;
    else this.walkPhase *= 0.8;

    this.x += this.vx;
    this._colX(world);
    this.y += this.vy;
    this._colY(world);
  }

  _colX(world) {
    const left = Math.floor(this.x / TILE_SIZE);
    const right = Math.floor((this.x + this.w - 1) / TILE_SIZE);
    const top = Math.floor(this.y / TILE_SIZE);
    const bottom = Math.floor((this.y + this.h - 1) / TILE_SIZE);

    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (isTileSolid(world.getTile(tx, ty))) {
          if (this.vx > 0) this.x = tx * TILE_SIZE - this.w;
          else if (this.vx < 0) this.x = (tx + 1) * TILE_SIZE;
          this.vx = 0;
        }
      }
    }
  }

  _colY(world) {
    this.onGround = false;
    const left = Math.floor(this.x / TILE_SIZE);
    const right = Math.floor((this.x + this.w - 1) / TILE_SIZE);
    const top = Math.floor(this.y / TILE_SIZE);
    const bottom = Math.floor((this.vy < 0 ? (this.y + this.h - 1) : (this.y + this.h)) / TILE_SIZE);

    for (let ty = top; ty <= bottom; ty++) {
      for (let tx = left; tx <= right; tx++) {
        if (isTileSolid(world.getTile(tx, ty))) {
          if (this.vy > 0) {
            this.y = ty * TILE_SIZE - this.h;
            this.onGround = true;
          } else if (this.vy < 0) {
            this.y = (ty + 1) * TILE_SIZE;
          }
          this.vy = 0;
        }
      }
    }
  }

  draw(ctx, camX, camY, atlas) {
    // Dash afterimages
    for (const ghost of this.afterimages) {
      ctx.save();
      ctx.globalAlpha = (ghost.life / 10) * 0.35;
      ctx.fillStyle = COLOR_CYAN;
      ctx.fillRect(Math.floor(ghost.x - camX + 2), Math.floor(ghost.y - camY + 2), this.w - 4, this.h - 4);
      ctx.restore();
    }

    ctx.save();
    if (this.invulnTimer > 0 && this.dashTimer <= 0 && Math.floor(this.invulnTimer / 3) % 2 === 1) {
      ctx.globalAlpha = 0.55;
    }

    const dx = Math.floor(this.x - camX);
    const dy = Math.floor(this.y - camY);

    const breath = (!this.isMoving) ? Math.sin(this.animTick * 0.08) * 1.2 : 0;
    const bob = (this.isMoving && this.onGround) ? Math.sin(this.walkPhase * 2) * 1.5 : 0;
    const leg1Off = this.onGround ? Math.sin(this.walkPhase) * 6 : 2;
    const leg2Off = this.onGround ? -Math.sin(this.walkPhase) * 6 : -3;

    if (this.inv.countItem("Oxygen Tank") > 0) {
      const oxX = dx + (this.facingRight ? 1 : 13);
      ctx.fillStyle = "#d2e1f5";
      ctx.fillRect(oxX, dy + 12 + Math.floor(bob), 6, 14);
    }

    ctx.fillStyle = this.color;
    ctx.fillRect(dx + (this.facingRight ? 4 : 10), dy + 24 + bob, 5, 14 + Math.floor(leg2Off));
    ctx.fillRect(dx + (this.facingRight ? 10 : 4), dy + 24 + bob, 5, 14 + Math.floor(leg1Off));

    if (this.inv.armor.boots === "Core Striders") {
      ctx.fillStyle = "#ff6e19";
      ctx.fillRect(dx + (this.facingRight ? 4 : 10), dy + 35 + Math.floor(leg2Off + bob), 5, 4);
      ctx.fillRect(dx + (this.facingRight ? 10 : 4), dy + 35 + Math.floor(leg1Off + bob), 5, 4);
    }

    const torsoY = dy + 10 + Math.floor(bob + breath);
    const chest = this.inv.armor.chest;
    ctx.fillStyle = (chest === "Thermal Suit") ? "#ff6e19" : (chest === "Core Exosuit") ? "#282d3c" : (chest === "Acid-Resistant Suit") ? "#8cd246" : this.color;
    ctx.fillRect(dx + 2, torsoY, 16, 16);
    if (chest === "Core Exosuit") {
      ctx.fillStyle = COLOR_CYAN;
      ctx.fillRect(dx + 7, torsoY + 4, 6, 6);
    }

    const headY = dy + Math.floor(bob + breath);
    ctx.fillStyle = "#ebd2b4";
    ctx.fillRect(dx + 3, headY, 14, 11);
    ctx.fillStyle = "#141419";
    const eyeX = dx + (this.facingRight ? 12 : 4);
    ctx.fillRect(eyeX, headY + 4, 3, 3);

    if (this.inv.armor.helmet === "Iron Helmet") {
      ctx.fillStyle = "#b9bece";
      ctx.fillRect(dx + 2, headY - 2, 16, 8);
      ctx.fillStyle = "#5adcff";
      ctx.fillRect(dx + (this.facingRight ? 11 : 3), headY + 2, 6, 2);
    }

    const armX = dx + (this.facingRight ? 14 : 2);
    const armY = torsoY + 4;
    ctx.strokeStyle = "#ebd2b4";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(armX, armY);

    const sel = this.inv.getSelected();
    if (this.swingAnim > 0) {
      const ang = (this.swingAnim / 10.0) * Math.PI * 0.85;
      const ox = Math.cos(ang) * 22 * (this.facingRight ? 1 : -1);
      const oy = -Math.sin(ang) * 20;
      ctx.lineTo(armX + ox, armY + oy);
      ctx.stroke();

      if (sel) {
        if (typeof sel.item === "number" || atlas.get("b_" + sel.item)) {
          atlas.draw(ctx, "b_" + sel.item, armX + ox - 12, armY + oy - 12, 24, 24);
        } else {
          atlas.draw(ctx, "i_" + sel.item, armX + ox - 12, armY + oy - 12, 24, 24);
        }
      }
    } else {
      const hx = armX + (this.facingRight ? 4 : -4);
      const hy = armY + 11;
      ctx.lineTo(hx, hy);
      ctx.stroke();

      if (sel) {
        if (typeof sel.item === "number" || atlas.get("b_" + sel.item)) {
          atlas.draw(ctx, "b_" + sel.item, hx - 7, hy - 7, 14, 14);
        } else {
          atlas.draw(ctx, "i_" + sel.item, hx - 9, hy - 10, 18, 18);
        }
      }
    }

    ctx.restore();
  }
}
// =============================================================================
// ASTROSTRATA: REIGNITION — COMPLETE ZERO-DEPENDENCY ENGINE (PART 4 / 5)
// Main Engine Controller (AstroStrataEngine), Rarity Shader System,
// Glassmorphism UI Renderer, 3x3/Vein Excavation Logic & Input Matrix
// =============================================================================

class AstroStrataEngine {
  constructor() {
    this.canvas = document.getElementById("gameCanvas");
    this.ctx = this.canvas.getContext("2d");
    const isMobileTablet = (('ontouchstart' in window) || navigator.maxTouchPoints > 0);
    this.dpr = Math.min(window.devicePixelRatio || 1, isMobileTablet ? 1.5 : 2.0);
    this.canvas.width = Math.floor(SCREEN_WIDTH * this.dpr);
    this.canvas.height = Math.floor(SCREEN_HEIGHT * this.dpr);

    this.sound = new SoundEngine();
    this.atlas = new UnifiedTextureAtlas();
    this.lighting = new OptimizedLighting();
    this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);

    // Offscreen live minimap buffer (90x56 tiles scaled 2x -> 180x112)
    this.minimapCanvas = document.createElement("canvas");
    this.minimapCanvas.width = 90;
    this.minimapCanvas.height = 56;
    this.minimapCtx = this.minimapCanvas.getContext("2d");
    this.minimapTick = 0;

    this.state = "MENU";
    this.controlsReturnState = "MENU";
    this.worldsList = [];
    this.selectedWorldIdx = 0;
    this.worldScrollOffset = 0;
    this.deleteConfirmPending = false;
    this.lastWorldClickIdx = -1;
    this.lastWorldClickTime = 0;
    this.activeWorldKey = null;

    this.inputWorldName = "New Sector";
    this.selectedCreateClass = "Warrior";
    this.nameInputActive = false;

    this.player = null;
    this.enemies = [];
    this.projectiles = [];
    this.particles = [];
    this.slashEffects = [];
    this.shockwaves = [];
    this.radarPings = [];
    this.floatTexts = [];

    this.cursorItem = null;
    this.selectedInvSlot = null;
    this.camX = 0;
    this.camY = 0;
    this.screenShake = 0;
    this.uiTick = 0;

    this.craftCategory = "ALL";
    this.craftOnlyAvailable = false;
    this.searchQuery = "";
    this.searchActive = false;
    this.recipeScrollOffset = 0;
    this.planetScrollOffset = 0;
    this.craftToastText = "";
    this.craftToastTimer = 0;
    this.saveToastTimer = 0;
    this.showMinimap = true;

    this.completedMissions = [];
    this.missionToastTitle = "";
    this.missionToastReward = "";
    this.missionToastTimer = 0;

    this.mineStreak = 0;
    this.mineStreakTimer = 0;
    this.respawnPoint = null;
    this.gameWon = false;

    this.keys = {};
    this.mouse = { x: 0, y: 0, down: false, rightDown: false };
    this.soundTimer = 0;
    this.autoSaveTimer = 0;

    this.lockedTargetTile = null;

    this.isTouchDevice = ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
    this.activeTouches = new Map();

    // Precompute deterministic starfield for menu & space skies
    this.stars = Array.from({ length: 75 }, (_, idx) => ({
      x: (idx * 173 + 37) % SCREEN_WIDTH,
      y: (idx * 97 + 29) % 440,
      r: (idx % 3 === 0) ? 2 : 1,
      phase: idx * 0.7
    }));

    this.loadSectorIndex();
    this.setupListeners();
  }

  // ===========================================================================
  // SCI-FI UI & RARITY HELPER METHODS
  // ===========================================================================

  _isHovered(x, y, w, h) {
    return this.mouse.x >= x && this.mouse.x <= x + w && this.mouse.y >= y && this.mouse.y <= y + h;
  }

  _getItemRarity(itemKey) {
    if (itemKey === null || itemKey === undefined) {
      return { border: "#344056", bg: "rgba(18, 24, 38, 0.78)", label: "EMPTY" };
    }
    const name = BLOCK_DATA[itemKey]?.name || String(itemKey);
    const idata = ITEM_DEFINITIONS[itemKey] || {};
    const bdata = BLOCK_DATA[itemKey] || {};

    if (
      idata.type === "victory" ||
      name.includes("Singularity") || name.includes("Antimatter") ||
      name.includes("Chronos") || name.includes("Tachyon") ||
      name.includes("Dark Matter") || (idata.tier && idata.tier >= 11)
    ) {
      return { border: "#ff2e93", bg: "rgba(72, 14, 48, 0.82)", glow: "#ff2e93", label: "COSMIC" };
    }

    if (
      idata.type === "rocket" || idata.type === "special" ||
      name.includes("Aetherium") || name.includes("Core") ||
      name.includes("Quantum") || name.includes("Warp") ||
      (idata.tier && idata.tier >= 5) || (bdata.req_tier && bdata.req_tier >= 5)
    ) {
      return { border: "#ffd700", bg: "rgba(64, 48, 12, 0.82)", glow: "#ffd700", label: "EPIC" };
    }

    if (
      name.includes("Diamond") || name.includes("Obsidian") ||
      name.includes("Titanium") || name.includes("Uranium") ||
      name.includes("Amethyst") || name.includes("Plasma") ||
      name.includes("Cryo") || name.includes("Magma") ||
      (idata.tier && idata.tier === 4) || (bdata.req_tier && bdata.req_tier === 4)
    ) {
      return { border: "#b84dff", bg: "rgba(44, 20, 74, 0.82)", glow: "#b84dff", label: "RARE" };
    }

    if (
      name.includes("Iron") || name.includes("Gold") ||
      name.includes("Cobalt") || name.includes("Helium") ||
      name.includes("Circuit") || idata.type === "consumable" ||
      idata.type === "armor" || idata.type === "accessory" ||
      (idata.tier && idata.tier >= 2) || (bdata.req_tier && bdata.req_tier >= 2)
    ) {
      return { border: "#38b6ff", bg: "rgba(16, 42, 68, 0.82)", glow: "#38b6ff", label: "UNCOMMON" };
    }

    return { border: "#52607a", bg: "rgba(22, 28, 42, 0.82)", glow: null, label: "COMMON" };
  }

  _drawGlassPanel(x, y, w, h, borderColor = COLOR_GOLD, cut = 10, headerH = 0, showBrackets = true) {
    const ctx = this.ctx;
    ctx.save();

    ctx.beginPath();
    ctx.moveTo(x + cut, y);
    ctx.lineTo(x + w - cut, y);
    ctx.lineTo(x + w, y + cut);
    ctx.lineTo(x + w, y + h - cut);
    ctx.lineTo(x + w - cut, y + h);
    ctx.lineTo(x + cut, y + h);
    ctx.lineTo(x, y + h - cut);
    ctx.lineTo(x, y + cut);
    ctx.closePath();

    const grad = ctx.createLinearGradient(x, y, x, y + h);
    grad.addColorStop(0, "rgba(20, 27, 44, 0.92)");
    grad.addColorStop(0.5, "rgba(12, 16, 28, 0.95)");
    grad.addColorStop(1, "rgba(8, 10, 18, 0.98)");
    ctx.fillStyle = grad;
    ctx.fill();

    if (headerH > 0) {
      ctx.save();
      ctx.clip();
      const hGrad = ctx.createLinearGradient(x, y, x + w, y);
      hGrad.addColorStop(0, "rgba(90, 220, 255, 0.16)");
      hGrad.addColorStop(0.5, "rgba(255, 215, 0, 0.12)");
      hGrad.addColorStop(1, "rgba(90, 220, 255, 0.04)");
      ctx.fillStyle = hGrad;
      ctx.fillRect(x, y, w, headerH);
      ctx.strokeStyle = "rgba(90, 220, 255, 0.3)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y + headerH);
      ctx.lineTo(x + w, y + headerH);
      ctx.stroke();
      ctx.restore();
    }

    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + cut + 2, y + 2);
    ctx.lineTo(x + w - cut - 2, y + 2);
    ctx.stroke();

    if (showBrackets && cut >= 4) {
      ctx.strokeStyle = COLOR_CYAN;
      ctx.lineWidth = 2;
      const bLen = Math.min(12, cut + 3);
      ctx.beginPath();
      ctx.moveTo(x, y + cut + bLen); ctx.lineTo(x, y + cut); ctx.lineTo(x + cut, y); ctx.lineTo(x + cut + bLen, y);
      ctx.moveTo(x + w, y + h - cut - bLen); ctx.lineTo(x + w, y + h - cut); ctx.lineTo(x + w - cut, y + h); ctx.lineTo(x + w - cut - bLen, y + h);
      ctx.stroke();
    }

    ctx.restore();
  }

  _drawButton(x, y, w, h, label, accent = COLOR_GOLD, hovered = false, disabled = false, fontSize = 13) {
    const ctx = this.ctx;
    ctx.save();
    const borderCol = disabled ? "#2d3446" : hovered ? COLOR_WHITE : accent;
    this._drawGlassPanel(x, y, w, h, borderCol, Math.min(6, Math.floor(h / 4)), 0, false);

    if (hovered && !disabled) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
      ctx.fillRect(x + 2, y + 2, w - 4, h - 4);
    }

    ctx.fillStyle = disabled ? "#5a637a" : hovered ? COLOR_WHITE : accent;
    ctx.font = `bold ${fontSize}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(label, x + w / 2, y + h / 2 + 1);
    ctx.restore();
  }

  _wrapText(text, maxWidth, font = "11px system-ui, -apple-system, sans-serif") {
    const ctx = this.ctx;
    ctx.save();
    ctx.font = font;
    const words = String(text || "").split(/\s+/);
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) lines.push(line);
    ctx.restore();
    return lines;
  }

  _drawMenuBackdrop() {
    const ctx = this.ctx;
    ctx.save();

    const bgGrad = ctx.createLinearGradient(0, 0, 0, SCREEN_HEIGHT);
    bgGrad.addColorStop(0, "#080b14");
    bgGrad.addColorStop(0.55, "#0e1526");
    bgGrad.addColorStop(1, "#161224");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // Subtle sci-fi coordinate grid
    ctx.strokeStyle = "rgba(90, 220, 255, 0.045)";
    ctx.lineWidth = 1;
    for (let gx = 0; gx < SCREEN_WIDTH; gx += 64) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, SCREEN_HEIGHT); ctx.stroke();
    }
    for (let gy = 0; gy < SCREEN_HEIGHT; gy += 64) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(SCREEN_WIDTH, gy); ctx.stroke();
    }

    // Twinkling stars
    for (const st of this.stars) {
      const tw = 0.35 + 0.55 * Math.abs(Math.sin(this.uiTick * 0.02 + st.phase));
      ctx.fillStyle = `rgba(220, 240, 255, ${tw.toFixed(2)})`;
      ctx.fillRect(st.x, st.y, st.r, st.r);
    }

    // Glowing stratified planet emblem on backdrop
    const px = SCREEN_WIDTH * 0.82;
    const py = SCREEN_HEIGHT * 0.62;
    const rad = 165;
    const aura = ctx.createRadialGradient(px, py, rad * 0.4, px, py, rad * 1.45);
    aura.addColorStop(0, "rgba(90, 220, 255, 0.16)");
    aura.addColorStop(0.6, "rgba(255, 160, 40, 0.07)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(px, py, rad * 1.45, 0, Math.PI * 2);
    ctx.fill();

    // Planetary crust, mantle & inner core rings
    const rings = [
      { r: rad, col: "rgba(42, 68, 98, 0.32)" },
      { r: rad * 0.78, col: "rgba(140, 62, 34, 0.28)" },
      { r: rad * 0.52, col: "rgba(235, 110, 28, 0.3)" },
      { r: rad * 0.26, col: "rgba(255, 225, 115, 0.45)" }
    ];
    for (const rg of rings) {
      ctx.fillStyle = rg.col;
      ctx.beginPath();
      ctx.arc(px, py, rg.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = "rgba(90, 220, 255, 0.22)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(px, py, rad * 1.25, rad * 0.34, -0.35, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  _drawWorldBackground() {
    const ctx = this.ctx;
    const pName = this.world.current_planet;
    const pdata = PLANET_DATA[pName] || PLANET_DATA["Earth"];
    const baseSky = pdata.sky_color || "#87c3f5";

    ctx.save();
    if (pName === "Earth") {
      const g = ctx.createLinearGradient(0, 0, 0, SCREEN_HEIGHT);
      g.addColorStop(0, "#4e92d4");
      g.addColorStop(0.6, "#87c3f5");
      g.addColorStop(1, "#bfe2ff");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

      // Sun & warm atmospheric halo
      const sunX = 1040 - this.camX * 0.04;
      const sunY = 120 - this.camY * 0.04;
      const sg = ctx.createRadialGradient(sunX, sunY, 8, sunX, sunY, 96);
      sg.addColorStop(0, "rgba(255, 250, 210, 0.95)");
      sg.addColorStop(0.35, "rgba(255, 225, 130, 0.35)");
      sg.addColorStop(1, "rgba(255, 225, 130, 0)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sunX, sunY, 96, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const g = ctx.createLinearGradient(0, 0, 0, SCREEN_HEIGHT);
      g.addColorStop(0, "#080a14");
      g.addColorStop(1, baseSky);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

      // Twinkling stars in alien sky
      for (const st of this.stars) {
        const sx = (st.x - Math.floor(this.camX * 0.06) + SCREEN_WIDTH * 4) % SCREEN_WIDTH;
        const tw = 0.35 + 0.55 * Math.abs(Math.sin(this.uiTick * 0.025 + st.phase));
        ctx.fillStyle = `rgba(235, 245, 255, ${tw.toFixed(2)})`;
        ctx.fillRect(sx, st.y, st.r, st.r);
      }

      // Distant celestial body
      const orbX = 980 - this.camX * 0.04;
      const orbY = 135 - this.camY * 0.04;
      ctx.fillStyle = "rgba(255, 240, 210, 0.16)";
      ctx.beginPath();
      ctx.arc(orbX, orbY, 44, 0, Math.PI * 2);
      ctx.fill();
    }

    // Parallax mountain silhouette near horizon
    const horizonBase = CRUST_SURFACE * TILE_SIZE - this.camY + 40;
    if (horizonBase > -160 && horizonBase < SCREEN_HEIGHT + 160) {
      ctx.fillStyle = (pName === "Earth") ? "rgba(42, 74, 112, 0.36)" : "rgba(12, 16, 28, 0.45)";
      ctx.beginPath();
      ctx.moveTo(0, SCREEN_HEIGHT);
      for (let sx = 0; sx <= SCREEN_WIDTH + 64; sx += 64) {
        const wx = sx + this.camX * 0.25;
        const h = Math.sin(wx * 0.004) * 52 + Math.cos(wx * 0.009) * 28;
        ctx.lineTo(sx, horizonBase - 65 - h);
      }
      ctx.lineTo(SCREEN_WIDTH, SCREEN_HEIGHT);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  _drawMinimap() {
    if (!this.player || !this.showMinimap) return;
    const mx = SCREEN_WIDTH - 194;
    const my = 52;
    const mw = 180;
    const mh = 112;

    const pTx = Math.floor((this.player.x + this.player.w / 2) / TILE_SIZE);
    const pTy = Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE);
    const startX = Math.max(0, Math.min(this.world.width - 90, pTx - 45));
    const startY = Math.max(0, Math.min(this.world.height - 56, pTy - 28));

    this.minimapTick++;
    if (this.minimapTick % 8 === 1) {
      const mctx = this.minimapCtx;
      mctx.fillStyle = "#090d16";
      mctx.fillRect(0, 0, 90, 56);
      for (let x = 0; x < 90; x++) {
        const wx = startX + x;
        const surfY = this.world.getSurfaceY(wx);
        for (let y = 0; y < 56; y++) {
          const wy = startY + y;
          const t = this.world.getTile(wx, wy);
          if (t === AIR) {
            mctx.fillStyle = wy > surfY ? "#141926" : "#1d314d";
          } else {
            mctx.fillStyle = BLOCK_DATA[t]?.color || "#787880";
          }
          mctx.fillRect(x, y, 1, 1);
        }
      }
    }

    this._drawGlassPanel(mx - 4, my - 4, mw + 8, mh + 8, COLOR_CYAN, 6, 0, false);
    this.ctx.save();
    this.ctx.imageSmoothingEnabled = false;
    this.ctx.drawImage(this.minimapCanvas, mx, my, mw, mh);

    // Draw enemies as red dots
    this.ctx.fillStyle = COLOR_HP;
    for (const e of this.enemies) {
      const ex = Math.floor(e.x / TILE_SIZE) - startX;
      const ey = Math.floor(e.y / TILE_SIZE) - startY;
      if (ex >= 0 && ex < 90 && ey >= 0 && ey < 56) {
        this.ctx.fillRect(mx + ex * 2 - 1, my + ey * 2 - 1, e.boss ? 5 : 3, e.boss ? 5 : 3);
      }
    }

    // Draw player marker as bright gold crosshair
    const px = mx + (pTx - startX) * 2;
    const py = my + (pTy - startY) * 2;
    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.fillRect(px - 2, py - 2, 4, 4);
    this.ctx.fillStyle = COLOR_WHITE;
    this.ctx.fillRect(px - 1, py - 1, 2, 2);

    this.ctx.fillStyle = "rgba(8, 12, 20, 0.78)";
    this.ctx.fillRect(mx + 2, my + 2, 54, 13);
    this.ctx.fillStyle = COLOR_CYAN;
    this.ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
    this.ctx.fillText("RADAR [M]", mx + 5, my + 11);
    this.ctx.restore();
  }

  _drawRadarPings() {
    if (this.radarPings.length === 0) return;
    const ctx = this.ctx;
    ctx.save();
    for (const ping of this.radarPings) {
      const px = Math.floor(ping.tx * TILE_SIZE + 16 - this.camX);
      const py = Math.floor(ping.ty * TILE_SIZE + 16 - this.camY);
      const alpha = Math.max(0, ping.life / ping.maxLife);
      const r = 8 + ((this.uiTick * 0.6) % 14);
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = ping.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = ping.color;
      ctx.fillRect(px - 3, py - 3, 6, 6);
    }
    ctx.restore();
  }

  _drawSegmentedBar(x, y, w, h, ratio, colorStart, colorEnd, segments = 10, label = "") {
    const ctx = this.ctx;
    const clamped = Math.max(0, Math.min(1, ratio));
    ctx.save();

    ctx.fillStyle = "rgba(8, 10, 16, 0.9)";
    ctx.fillRect(x, y, w, h);

    const fillW = Math.floor(w * clamped);
    if (fillW > 0) {
      const g = ctx.createLinearGradient(x, y, x, y + h);
      g.addColorStop(0, colorStart);
      g.addColorStop(1, colorEnd);
      ctx.fillStyle = g;
      ctx.fillRect(x, y, fillW, h);

      ctx.fillStyle = "rgba(255, 255, 255, 0.28)";
      ctx.fillRect(x, y, fillW, Math.max(2, Math.floor(h * 0.28)));
    }

    ctx.fillStyle = "rgba(10, 12, 18, 0.72)";
    const segW = w / segments;
    for (let i = 1; i < segments; i++) {
      ctx.fillRect(Math.floor(x + i * segW), y, 2, h);
    }

    ctx.strokeStyle = "rgba(220, 235, 255, 0.75)";
    ctx.lineWidth = 1.2;
    ctx.strokeRect(x, y, w, h);

    if (label) {
      ctx.font = `bold ${h <= 12 ? 9 : 10}px system-ui, -apple-system, sans-serif`;
      ctx.textAlign = "left";
      ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
      ctx.fillText(label, x + 7, y + h - 2);
      ctx.fillStyle = COLOR_WHITE;
      ctx.fillText(label, x + 6, y + h - 3);
    }
    ctx.restore();
  }

  _drawRaritySlot(x, y, w, h, slotObj, isSelected = false, hotkeyLabel = "", isHovered = false) {
    const ctx = this.ctx;
    const rarity = this._getItemRarity(slotObj ? slotObj.item : null);
    ctx.save();

    ctx.fillStyle = isSelected ? "rgba(255, 215, 0, 0.28)" : isHovered ? "rgba(90, 220, 255, 0.16)" : rarity.bg;
    ctx.fillRect(x, y, w, h);

    if (slotObj) {
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, "rgba(255, 255, 255, 0.12)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0.25)");
      ctx.fillStyle = grad;
      ctx.fillRect(x + 1, y + 1, w - 2, h - 2);
    }

    ctx.strokeStyle = isSelected ? COLOR_GOLD : isHovered ? COLOR_CYAN : rarity.border;
    ctx.lineWidth = isSelected ? 2.4 : isHovered ? 1.8 : 1.3;
    ctx.strokeRect(x, y, w, h);

    if (slotObj && rarity.glow) {
      ctx.fillStyle = rarity.border;
      ctx.fillRect(x, y, 4, 2); ctx.fillRect(x, y, 2, 4);
      ctx.fillRect(x + w - 4, y + h - 2, 4, 2); ctx.fillRect(x + w - 2, y + h - 4, 2, 4);
    }

    if (hotkeyLabel) {
      ctx.fillStyle = isSelected ? COLOR_GOLD : "rgba(160, 175, 205, 0.65)";
      ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(hotkeyLabel, x + 3, y + 10);
    }

    if (slotObj) {
      const iconSz = Math.min(32, w - 12);
      const off = Math.floor((w - iconSz) / 2);
      this.drawItemIcon(ctx, slotObj.item, x + off, y + off, iconSz, iconSz);

      if (slotObj.count > 1) {
        ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        ctx.textAlign = "right";
        ctx.fillStyle = "rgba(0, 0, 0, 0.85)";
        ctx.fillText(`${slotObj.count}`, x + w - 2, y + h - 3);
        ctx.fillStyle = COLOR_GOLD;
        ctx.fillText(`${slotObj.count}`, x + w - 3, y + h - 4);
      }
    }
    ctx.restore();
  }

  drawItemIcon(ctx, key, x, y, w = 32, h = 32) {
    if (typeof key === "number" || this.atlas.get("b_" + key)) {
      this.atlas.draw(ctx, "b_" + key, x, y, w, h);
    } else {
      this.atlas.draw(ctx, "i_" + key, x, y, w, h);
    }
  }

  // ===========================================================================
  // WORKSHOP & STATION PROXIMITY
  // ===========================================================================

  isNearStation(targetBlock) {
    if (!this.player) return false;
    const px = Math.floor((this.player.x + this.player.w / 2) / TILE_SIZE);
    const py = Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE);
    for (let dx = -5; dx <= 5; dx++) {
      for (let dy = -5; dy <= 5; dy++) {
        if (this.world.getTile(px + dx, py + dy) === targetBlock) return true;
      }
    }
    return false;
  }

  hasStationPlaced(targetBlock) {
    for (let x = 0; x < this.world.width; x++) {
      for (let y = 0; y < this.world.height; y++) {
        if (this.world.tiles[x][y] === targetBlock) return true;
      }
    }
    return false;
  }

  checkStationOk(reqStation) {
    if (!reqStation || reqStation === "hand") return true;
    const map = {
      workbench: WORKBENCH,
      furnace: FURNACE,
      assembler: ASSEMBLER,
      launchpad: LAUNCHPAD,
      particle_collider: PARTICLE_COLLIDER
    };
    return this.isNearStation(map[reqStation] || WORKBENCH);
  }

  // ===========================================================================
  // PERSISTENCE & SECTOR DATA
  // ===========================================================================

  loadSectorIndex() {
    try {
      const raw = localStorage.getItem(SAVES_INDEX_KEY);
      this.worldsList = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(this.worldsList)) this.worldsList = [];
    } catch (e) {
      this.worldsList = [];
    }
    if (this.selectedWorldIdx >= this.worldsList.length) {
      this.selectedWorldIdx = Math.max(0, this.worldsList.length - 1);
    }
    this.worldScrollOffset = Math.max(0, Math.min(this.worldScrollOffset, Math.max(0, this.worldsList.length - 5)));
  }

  saveSectorIndex() {
    try {
      localStorage.setItem(SAVES_INDEX_KEY, JSON.stringify(this.worldsList));
    } catch (e) {}
  }

  saveCurrentSector() {
    if (!this.activeWorldKey || !this.player) return;
    const sectorData = {
      id: this.activeWorldKey,
      gameWon: this.gameWon,
      completedMissions: this.completedMissions,
      respawnPoint: this.respawnPoint,
      player: {
        x: this.player.x,
        y: this.player.y,
        hp: this.player.hp,
        max_hp: this.player.max_hp,
        base_damage: this.player.base_damage,
        mine_mult: this.player.mine_mult,
        energy: this.player.energy,
        level: this.player.level,
        xp: this.player.xp,
        xp_next: this.player.xp_next,
        pClass: this.player.pClass,
        slots: this.player.inv.slots,
        armor: this.player.inv.armor
      },
      world: {
        tiles: this.world.tiles,
        planet: this.world.current_planet,
        lootCaches: Array.from(this.world.lootCaches)
      }
    };

    try {
      localStorage.setItem(SECTOR_DATA_PREFIX + this.activeWorldKey, JSON.stringify(sectorData));
      const entry = this.worldsList.find(w => w.id === this.activeWorldKey);
      if (entry) {
        entry.savedAt = new Date().toLocaleDateString();
        entry.planet = this.world.current_planet;
        entry.level = this.player.level;
        this.saveSectorIndex();
      }
      this.saveToastTimer = 90;
    } catch (e) {
      console.warn("Storage quota full or disabled:", e);
    }
  }

  _giveStarterGear(player, chosenClass) {
    if (chosenClass === "Warrior") {
      player.inv.addItem("Stone Sword", 1);
      player.inv.addItem("Wood Pickaxe", 1);
      player.inv.addItem("Wood Axe", 1);
      player.inv.addItem(TORCH, 16);
      player.inv.addItem("Health Potion", 2);
      player.inv.armor.helmet = "Iron Helmet";
    } else if (chosenClass === "Mage") {
      player.inv.addItem("Arcane Flame Wand", 1);
      player.inv.addItem("Wood Pickaxe", 1);
      player.inv.addItem("Wood Axe", 1);
      player.inv.addItem(TORCH, 16);
      player.inv.addItem("Health Potion", 2);
    } else if (chosenClass === "Ranger") {
      player.inv.addItem("Wood Shortbow", 1);
      player.inv.addItem("Wood Pickaxe", 1);
      player.inv.addItem("Wood Axe", 1);
      player.inv.addItem(TORCH, 16);
      player.inv.addItem("Swiftness Elixir", 1);
      player.inv.addItem("Health Potion", 1);
    } else {
      player.inv.addItem("Stone Pickaxe", 1);
      player.inv.addItem("Wood Axe", 1);
      player.inv.addItem("Wood Shovel", 1);
      player.inv.addItem(TORCH, 24);
      player.inv.addItem("Dynamite", 3);
    }
  }

  _spawnInitialEnemies(planetName, centerX, spawnY) {
    const pTier = PLANET_DATA[planetName]?.tier || 0;
    const etype = pTier >= 8 ? "Core" : pTier >= 3 ? "Mantle" : "Crust";
    const list = [new SlimeEnemy(centerX + 180, spawnY - 20, etype, pTier)];
    if (pTier >= 1) {
      list.push(new WispEnemy(centerX - 200, spawnY - 60, etype, pTier));
    }
    return list;
  }

  loadSectorGame(sectorId) {
    let data = null;
    try {
      const raw = localStorage.getItem(SECTOR_DATA_PREFIX + sectorId);
      if (raw) data = JSON.parse(raw);
    } catch (e) {
      console.warn("Sector parse error, re-generating sector:", e);
    }

    const sectorMeta = this.worldsList.find(w => w.id === sectorId) || {
      name: "Fallback Sector",
      pClass: "Warrior",
      planet: "Earth"
    };

    if (data && data.world && data.world.tiles && data.player) {
      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
      this.world.tiles = data.world.tiles;
      this.world.current_planet = data.world.planet || sectorMeta.planet || "Earth";
      this.world.lootCaches = new Set(Array.isArray(data.world.lootCaches) ? data.world.lootCaches : []);
      if (this.world.recomputeSurfaces) this.world.recomputeSurfaces();

      const pData = data.player;
      const pClass = pData.pClass || sectorMeta.pClass || "Warrior";
      this.player = new Player(pData.x || Math.floor(WORLD_WIDTH / 2) * TILE_SIZE, pData.y || 20 * TILE_SIZE, pClass);
      this.player.max_hp = pData.max_hp || this.player.max_hp;
      this.player.hp = (typeof pData.hp === "number" && pData.hp > 0) ? Math.min(this.player.max_hp, pData.hp) : this.player.max_hp;
      this.player.level = pData.level || 1;
      this.player.xp = pData.xp || 0;
      this.player.xp_next = pData.xp_next || 100;
      const cStats = CLASSES[pClass] || CLASSES["Warrior"];
      this.player.base_damage = pData.base_damage || (cStats.dmg + (this.player.level - 1) * 4);
      this.player.mine_mult = pData.mine_mult || (cStats.mine_speed + (this.player.level - 1) * 0.15);
      this.player.energy = (typeof pData.energy === "number") ? pData.energy : 100;

      if (Array.isArray(pData.slots) && pData.slots.length === 30) {
        this.player.inv.slots = pData.slots;
      }
      if (pData.armor && typeof pData.armor === "object") {
        this.player.inv.armor = pData.armor;
      }
      this.gameWon = !!data.gameWon;
      this.completedMissions = Array.isArray(data.completedMissions) ? data.completedMissions : [];
      this.respawnPoint = data.respawnPoint || null;
    } else {
      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
      this.world.generate(sectorMeta.planet || "Earth");

      const spawnTileX = Math.floor(WORLD_WIDTH / 2);
      const surfY = this.world.getSurfaceY(spawnTileX);
      const spawnX = spawnTileX * TILE_SIZE;
      const spawnY = Math.max(2, surfY - 2) * TILE_SIZE;

      const pClass = sectorMeta.pClass || "Warrior";
      this.player = new Player(spawnX, spawnY, pClass);
      this._giveStarterGear(this.player, pClass);
      this.gameWon = false;
      this.completedMissions = [];
      this.respawnPoint = null;
    }

    this.enemies = this._spawnInitialEnemies(this.world.current_planet, this.player.x, this.player.y);
    this.projectiles = [];
    this.particles = [];
    this.slashEffects = [];
    this.shockwaves = [];
    this.radarPings = [];
    this.floatTexts = [];
    this.mineStreak = 0;
    this.mineStreakTimer = 0;
    this.activeWorldKey = sectorId;
    this.selectedInvSlot = null;
    this.lockedTargetTile = null;
    this.camX = Math.max(0, Math.min(this.player.x - SCREEN_WIDTH / 2, this.world.width * TILE_SIZE - SCREEN_WIDTH));
    this.camY = Math.max(0, Math.min(this.player.y - SCREEN_HEIGHT / 2, this.world.height * TILE_SIZE - SCREEN_HEIGHT));
    this.minimapTick = 0;
    this.state = "PLAYING";
    this.sound.play("craft");
    return true;
  }

  newWorldGame(name, chosenClass) {
    try {
      const cleanName = (name && name.trim()) ? name.trim() : `Sector ${this.worldsList.length + 1}`;
      const validClass = CLASSES[chosenClass] ? chosenClass : "Warrior";

      this.world = new World(WORLD_WIDTH, WORLD_HEIGHT);
      this.world.generate("Earth");

      const spawnTileX = Math.floor(WORLD_WIDTH / 2);
      const surfY = this.world.getSurfaceY(spawnTileX);
      const spawnX = spawnTileX * TILE_SIZE;
      const spawnY = Math.max(2, surfY - 2) * TILE_SIZE;

      this.player = new Player(spawnX, spawnY, validClass);
      this._giveStarterGear(this.player, validClass);

      this.enemies = this._spawnInitialEnemies("Earth", spawnX, spawnY);
      this.projectiles = [];
      this.particles = [];
      this.slashEffects = [];
      this.shockwaves = [];
      this.radarPings = [];
      this.floatTexts = [];
      this.mineStreak = 0;
      this.mineStreakTimer = 0;
      this.completedMissions = [];
      this.respawnPoint = null;
      this.gameWon = false;

      const newSector = {
        id: "sec_" + Date.now(),
        name: cleanName,
        pClass: validClass,
        planet: "Earth",
        level: 1,
        savedAt: new Date().toLocaleDateString()
      };

      this.worldsList.push(newSector);
      this.selectedWorldIdx = this.worldsList.length - 1;
      this.worldScrollOffset = Math.max(0, this.worldsList.length - 5);
      this.activeWorldKey = newSector.id;
      this.selectedInvSlot = null;
      this.lockedTargetTile = null;
      this.camX = Math.max(0, Math.min(this.player.x - SCREEN_WIDTH / 2, this.world.width * TILE_SIZE - SCREEN_WIDTH));
      this.camY = Math.max(0, Math.min(this.player.y - SCREEN_HEIGHT / 2, this.world.height * TILE_SIZE - SCREEN_HEIGHT));
      this.minimapTick = 0;
      this.saveSectorIndex();
      this.saveCurrentSector();

      this.state = "PLAYING";
    } catch (err) {
      console.error("Critical error in newWorldGame:", err);
      alert("Failed to initialize sector: " + err.message);
    }
  }

  deleteSelectedSector() {
    if (this.worldsList.length === 0) return;
    const target = this.worldsList[this.selectedWorldIdx];
    try {
      localStorage.removeItem(SECTOR_DATA_PREFIX + target.id);
    } catch (e) {}
    this.worldsList.splice(this.selectedWorldIdx, 1);
    this.selectedWorldIdx = Math.max(0, Math.min(this.selectedWorldIdx, this.worldsList.length - 1));
    this.worldScrollOffset = Math.max(0, Math.min(this.worldScrollOffset, Math.max(0, this.worldsList.length - 5)));
    this.deleteConfirmPending = false;
    this.saveSectorIndex();
    this.sound.play("break_stone");
  }

  travelToPlanet(targetPlanet) {
    if (targetPlanet === this.world.current_planet) return;
    const pdata = PLANET_DATA[targetPlanet];
    const targetTier = pdata.tier;

    let maxRocketTier = 0;
    for (let t = 1; t <= 15; t++) {
      if (this.player.inv.countItem(`Tier ${t} Rocket`) > 0) {
        maxRocketTier = Math.max(maxRocketTier, t);
      }
    }

    if (targetTier > 0 && maxRocketTier < targetTier) {
      this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 30, `Requires Tier ${targetTier} Rocket!`, COLOR_HP));
      this.sound.play("click");
      return;
    }

    this.sound.play("launch");
    this.world.generate(targetPlanet);

    const spawnTileX = Math.floor(WORLD_WIDTH / 2);
    const surfY = this.world.getSurfaceY(spawnTileX);
    const spawnX = spawnTileX * TILE_SIZE;
    const spawnY = Math.max(2, surfY - 2) * TILE_SIZE;

    this.player.x = spawnX;
    this.player.y = spawnY;
    this.player.vx = 0;
    this.player.vy = 0;
    this.world.setTile(spawnTileX - 2, surfY - 1, LAUNCHPAD);

    this.enemies = this._spawnInitialEnemies(targetPlanet, spawnX, spawnY);
    this.projectiles = [];
    this.particles = [];
    this.slashEffects = [];
    this.shockwaves = [new Shockwave(spawnX + 10, spawnY + 20, 120, COLOR_CYAN, 26)];
    this.radarPings = [];
    this.lockedTargetTile = null;
    this.minimapTick = 0;
    this.camX = Math.max(0, Math.min(this.player.x - SCREEN_WIDTH / 2, this.world.width * TILE_SIZE - SCREEN_WIDTH));
    this.camY = Math.max(0, Math.min(this.player.y - SCREEN_HEIGHT / 2, this.world.height * TILE_SIZE - SCREEN_HEIGHT));

    this.state = "PLAYING";
    this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 40, `TOUCHDOWN: ${pdata.name.toUpperCase()}!`, COLOR_CYAN, 90));
    this.saveCurrentSector();
  }

  respawnPlayer() {
    this.player.hp = this.player.max_hp;
    this.player.energy = this.player.max_energy;
    this.player.vx = 0;
    this.player.vy = 0;
    this.player.invulnTimer = 75;

    if (this.respawnPoint && this.respawnPoint.planet === this.world.current_planet) {
      this.player.x = this.respawnPoint.x;
      this.player.y = this.respawnPoint.y;
    } else {
      const spawnTileX = Math.floor(WORLD_WIDTH / 2);
      const surfY = this.world.getSurfaceY(spawnTileX);
      const spawnTileY = Math.max(2, surfY - 2);
      this.player.x = spawnTileX * TILE_SIZE;
      this.player.y = spawnTileY * TILE_SIZE;
    }

    this.camX = Math.max(0, Math.min(this.player.x - SCREEN_WIDTH / 2, this.world.width * TILE_SIZE - SCREEN_WIDTH));
    this.camY = Math.max(0, Math.min(this.player.y - SCREEN_HEIGHT / 2, this.world.height * TILE_SIZE - SCREEN_HEIGHT));
    this.lockedTargetTile = null;

    this.sound.play("warp");
    this.shockwaves.push(new Shockwave(this.player.x + 10, this.player.y + 20, 90, COLOR_GOLD, 22));
    this.floatTexts.push(new FloatingText(this.player.x + 10, this.player.y - 20, "SECTOR RESPAWN", COLOR_GOLD, 80));
  }

  lootChest(gx, gy) {
    const key = `${gx},${gy}`;
    if (!this.world.lootCaches.has(key)) {
      this.respawnPoint = {
        x: gx * TILE_SIZE + 6,
        y: (gy - 1) * TILE_SIZE,
        planet: this.world.current_planet
      };
      this.sound.play("warp");
      this.shockwaves.push(new Shockwave(gx * TILE_SIZE + 16, gy * TILE_SIZE + 16, 70, COLOR_CYAN, 20));
      this.floatTexts.push(new FloatingText(gx * TILE_SIZE, gy * TILE_SIZE - 12, "RESPAWN POINT SET!", COLOR_CYAN, 75));
      this.saveCurrentSector();
      return;
    }

    const pTier = PLANET_DATA[this.world.current_planet]?.tier || 0;
    const lootPool = pTier > 0
      ? [
          [TORCH, 8],
          ["Health Potion", 2],
          ["Hyper-Shield Flask", 1],
          ["Titanium Ingot", 3],
          ["Micro Circuit", 2],
          ["Uranium Fuel Rod", 1],
          ["Dynamite", 2]
        ]
      : (gy > UPPER_MANTLE_BOTTOM)
      ? [
          ["Diamond", 2],
          ["Obsidian", 5],
          ["Hyper-Shield Flask", 1],
          ["Amethyst", 4],
          ["Gold Ingot", 3],
          ["Dynamite", 3]
        ]
      : [
          [TORCH, 8],
          ["Coal", 6],
          ["Iron Ingot", 3],
          ["Health Potion", 2],
          [PLANKS, 10],
          ["Dynamite", 2],
          ["Gold Ingot", 2],
          ["Cobalt Ore", 3],
          ["Amethyst", 2]
        ];

    const reward = lootPool[Math.floor(Math.random() * lootPool.length)];
    if (!this.player.inv.addItem(reward[0], reward[1])) {
      this.floatTexts.push(new FloatingText(gx * TILE_SIZE, gy * TILE_SIZE - 10, "INVENTORY FULL!", COLOR_HP, 60));
      this.sound.play("click");
      return;
    }

    this.sound.play("craft");
    this.world.lootCaches.delete(key);
    const rName = BLOCK_DATA[reward[0]]?.name || reward[0];
    this.floatTexts.push(new FloatingText(gx * TILE_SIZE, gy * TILE_SIZE, `Looted: ${rName} x${reward[1]}`, COLOR_GOLD, 75));
    this.world.setTile(gx, gy, AIR);
  }

  triggerRadarScanner() {
    const px = Math.floor((this.player.x + this.player.w / 2) / TILE_SIZE);
    const py = Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE);
    let count = 0;
    this.radarPings = [];
    this.sound.play("radar");
    this.shockwaves.push(new Shockwave(this.player.x + 10, this.player.y + 20, 220, COLOR_CYAN, 24));

    for (let dx = -16; dx <= 16; dx++) {
      for (let dy = -16; dy <= 16; dy++) {
        const tx = px + dx;
        const ty = py + dy;
        if (tx < 0 || tx >= this.world.width || ty < 0 || ty >= this.world.height) continue;
        const t = this.world.getTile(tx, ty);
        if (BLOCK_DATA[t]?.name?.includes("Ore") || BLOCK_DATA[t]?.name?.includes("Crystal") || BLOCK_DATA[t]?.name?.includes("Geode")) {
          count++;
          this.radarPings.push({ tx, ty, color: BLOCK_DATA[t].color, life: 150, maxLife: 150 });
        }
      }
    }
    this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 25, `Sonar: ${count} Ores Located`, COLOR_CYAN, 65));
  }

  quickPlaceTorch() {
    if (!this.player) return false;
    const lightItem = this.player.inv.countItem(TORCH) > 0 ? TORCH
      : this.player.inv.countItem(NEON_LAMP) > 0 ? NEON_LAMP
      : this.player.inv.countItem(LANTERN) > 0 ? LANTERN : null;

    if (!lightItem) {
      this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 18, "No Torches / Lamps!", COLOR_HP, 45));
      this.sound.play("click");
      return false;
    }

    const aim = this.getAimTarget();
    let tx = Math.floor((this.player.x + this.player.w / 2) / TILE_SIZE);
    let ty = Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE);
    if (aim && aim.tx >= 0 && aim.tx < this.world.width && aim.ty >= 0 && aim.ty < this.world.height) {
      const dist = Math.hypot((aim.tx * TILE_SIZE + 16) - (this.player.x + this.player.w / 2), (aim.ty * TILE_SIZE + 16) - (this.player.y + this.player.h / 2));
      if (dist <= 185 && this.world.getTile(aim.tx, aim.ty) === AIR) {
        tx = aim.tx;
        ty = aim.ty;
      }
    }

    if (this.world.getTile(tx, ty) === AIR) {
      this.world.setTile(tx, ty, lightItem);
      this.player.inv.removeItem(lightItem, 1);
      this.sound.play("place");
      return true;
    }
    return false;
  }

  useConsumableItem(itemName) {
    const idata = ITEM_DEFINITIONS[itemName];
    if (!idata || idata.type !== "consumable") return false;
    if (this.player.inv.countItem(itemName) <= 0) return false;

    if (idata.heal) {
      if (this.player.hp >= this.player.max_hp) {
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 15, "HP FULL!", COLOR_CYAN, 35));
        return false;
      }
      this.player.inv.removeItem(itemName, 1);
      this.player.hp = Math.min(this.player.max_hp, this.player.hp + idata.heal);
      this.sound.play("potion");
      this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 12, `+${idata.heal} HP`, COLOR_EXP, 50));
      return true;
    }
    if (idata.buff === "speed") {
      this.player.inv.removeItem(itemName, 1);
      this.player.speedBuffTimer = 60 * 30;
      this.sound.play("potion");
      this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 12, "SPEED BOOST (30s)!", COLOR_GOLD, 60));
      return true;
    }
    return false;
  }

  getActiveMission() {
    for (const m of MISSIONS) {
      if (!this.completedMissions.includes(m.id)) return m;
    }
    return null;
  }

  checkMissions() {
    if (!this.player) return;
    const m = this.getActiveMission();
    if (!m) return;
    if (m.check(this)) {
      this.completedMissions.push(m.id);
      this.player.addXp(m.xp, this.floatTexts, this.sound);
      if (m.rewardItem && m.rewardCount > 0) {
        this.player.inv.addItem(m.rewardItem, m.rewardCount);
      }
      this.missionToastTitle = m.title;
      this.missionToastReward = m.rewardText;
      this.missionToastTimer = 180;
      this.sound.play("mission");
      this.saveCurrentSector();
    }
  }

  // ===========================================================================
  // COMBAT & EXCAVATION DYNAMICS
  // ===========================================================================

  _damageEnemy(e, idx, rawDmg, knockDir, isChill = false, isCrit = false) {
    e.hp -= rawDmg;
    e.hitFlash = 7;
    if (isChill) e.chillTimer = 150;
    const kbMult = this.player.pClass === "Warrior" ? 1.2 : 1.0;
    e.vx = knockDir * (e.boss ? 2.4 : 5.2) * kbMult;
    e.vy = e.boss ? -1.8 : -3.6;

    this.sound.play(isCrit ? "crit" : "hurt", 0.07);
    this.screenShake = Math.max(this.screenShake, isCrit ? 4.5 : 2.5);
    this.floatTexts.push(new FloatingText(
      e.x + e.w / 2,
      e.y - 12,
      isCrit ? `CRIT! -${rawDmg}` : `-${rawDmg}`,
      isCrit ? COLOR_GOLD : COLOR_HP,
      45
    ));

    for (let p = 0; p < (isCrit ? 10 : 6); p++) {
      this.particles.push(new Particle(e.x + e.w / 2, e.y + e.h / 2, (Math.random() - 0.5) * 4.5, -1 - Math.random() * 2.5, isCrit ? COLOR_GOLD : e.color, 4, 18));
    }

    if (e.hp <= 0) {
      this.player.addXp(e.xpValue || e.max_hp, this.floatTexts, this.sound);
      const drop = e.rollDrop ? e.rollDrop(this.world.current_planet) : null;
      if (drop) {
        if (this.player.inv.addItem(drop[0], drop[1])) {
          const dName = BLOCK_DATA[drop[0]]?.name || drop[0];
          this.floatTexts.push(new FloatingText(e.x + e.w / 2, e.y - 42, `+${dName} x${drop[1]}`, COLOR_CYAN, 60));
        } else {
          this.floatTexts.push(new FloatingText(e.x + e.w / 2, e.y - 42, "INVENTORY FULL!", COLOR_HP, 55));
        }
      }
      this.floatTexts.push(new FloatingText(e.x + e.w / 2, e.y - 26, e.boss ? "BOSS DEFEATED!" : "SLAIN!", COLOR_GOLD, 60));
      if (e.boss) {
        this.shockwaves.push(new Shockwave(e.x + e.w / 2, e.y + e.h / 2, 140, COLOR_GOLD, 28));
      }
      this.enemies.splice(idx, 1);
    }
  }

  performPlayerAttack(targetWorldX, targetWorldY) {
    if (!this.player || this.player.attackCooldown > 0) return false;

    const sel = this.player.inv.getSelected();
    const idata = sel ? (ITEM_DEFINITIONS[sel.item] || {}) : {};
    const pxCenter = this.player.x + this.player.w / 2;
    const pyCenter = this.player.y + this.player.h / 2;

    if (targetWorldX !== pxCenter) {
      this.player.facingRight = targetWorldX > pxCenter;
    }

    const critChance = (this.player.pClass === "Ranger" ? 0.25 : 0.1) + (idata.critBonus || 0);
    const critMult = this.player.pClass === "Warrior" ? 1.65 : 1.5;

    if (idata.type === "ranged" || idata.type === "magic") {
      this.player.attackCooldown = idata.cooldown || 18;
      this.player.swingAnim = 8;
      const ptype = idata.projType || (idata.type === "ranged" ? "arrow" : "magic");
      const classMagicMult = (idata.type === "magic" && this.player.pClass === "Mage") ? 1.2 : 1.0;
      const isCrit = Math.random() < critChance;
      const baseShot = ((this.player.base_damage / 2) + (idata.dmg || 12)) * classMagicMult;
      const dmg = Math.round(baseShot * (isCrit ? critMult : 1.0));
      this.projectiles.push(new Projectile(pxCenter, pyCenter, targetWorldX, targetWorldY, dmg, ptype, {
        pierce: !!idata.pierce,
        blastRadius: idata.blastRadius || 0
      }));
      this.sound.play(ptype === "arrow" ? "jump" : ptype === "ice" ? "ice" : "mine_glass", 0.06);
      return true;
    }

    this.player.attackCooldown = idata.cooldown || 14;
    this.player.swingAnim = 10;

    const reach = idata.reach || 75;
    const baseDmg = this.player.base_damage + (idata.dmg || (idata.tool_type ? 4 : 0));
    const slashAng = Math.atan2(targetWorldY - pyCenter, targetWorldX - pxCenter);

    if (idata.type === "weapon" || idata.slashWave) {
      const slashCol = idata.slashWave ? "#00f7ff" : idata.blastRadius ? "#ff6e19" : COLOR_GOLD;
      this.slashEffects.push(new SlashArc(pxCenter, pyCenter, slashAng, Math.min(reach * 0.72, 62), slashCol, 11));
    }
    if (idata.slashWave) {
      this.projectiles.push(new Projectile(pxCenter, pyCenter, targetWorldX, targetWorldY, Math.round(baseDmg * 0.75), "pulse", { pierce: true, life: 42 }));
    }

    let hitAny = false;
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      const exCenter = e.x + e.w / 2;
      const eyCenter = e.y + e.h / 2;
      const dist = Math.hypot(exCenter - pxCenter, eyCenter - pyCenter);

      if (dist <= reach) {
        hitAny = true;
        const isCrit = Math.random() < critChance;
        const totalDmg = Math.round((baseDmg + (Math.random() * 4 - 2)) * (isCrit ? critMult : 1.0));
        this._damageEnemy(e, i, totalDmg, this.player.facingRight ? 1 : -1, false, isCrit);
      }
    }

    if (hitAny && idata.blastRadius) {
      this.shockwaves.push(new Shockwave(pxCenter, pyCenter, idata.blastRadius, COLOR_HEAT, 18));
      for (let i = this.enemies.length - 1; i >= 0; i--) {
        const e = this.enemies[i];
        const d = Math.hypot((e.x + e.w / 2) - pxCenter, (e.y + e.h / 2) - pyCenter);
        if (d <= idata.blastRadius) {
          this._damageEnemy(e, i, Math.round(baseDmg * 0.45), this.player.facingRight ? 1 : -1, false, false);
        }
      }
    }

    return hitAny;
  }

  getAimTarget() {
    if (this.lockedTargetTile && this.player) {
      const dist = Math.hypot(
        (this.lockedTargetTile.tx * TILE_SIZE + 16) - (this.player.x + this.player.w / 2),
        (this.lockedTargetTile.ty * TILE_SIZE + 16) - (this.player.y + this.player.h / 2)
      );
      if (dist <= 220) {
        return this.lockedTargetTile;
      } else {
        this.lockedTargetTile = null;
      }
    }

    if (!this.player) return null;
    const aheadX = this.player.x + (this.player.facingRight ? this.player.w + 14 : -14);
    return {
      tx: Math.floor(aheadX / TILE_SIZE),
      ty: Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE)
    };
  }

  processContinuousDigging() {
    if (!this.mouse.down || this.state !== "PLAYING" || !this.player) return;

    const target = this.getAimTarget();
    if (!target) return;

    const tgx = target.tx;
    const tgy = target.ty;
    if (tgx < 0 || tgx >= this.world.width || tgy < 0 || tgy >= this.world.height) return;

    const maxReach = (this.player.inv.countItem("Magnetosphere Ring") > 0) ? 245 : 180;
    const pDist = Math.hypot((tgx * TILE_SIZE + 16) - (this.player.x + this.player.w / 2), (tgy * TILE_SIZE + 16) - (this.player.y + this.player.h / 2));
    if (pDist > maxReach) return;

    const t = this.world.getTile(tgx, tgy);
    if (t === AIR || t === LAVA || !BLOCK_DATA[t]) return;

    const evalMine = evaluateMiningInteraction(this.player, t);
    const key = `${tgx},${tgy}`;

    if (!evalMine.canDamage) {
      this.soundTimer++;
      if (this.soundTimer % 18 === 0) {
        this.sound.play("mine_metal");
        this.floatTexts.push(new FloatingText(tgx * TILE_SIZE, tgy * TILE_SIZE, evalMine.msg, COLOR_HP, 30));
      }
      return;
    }

    const comboMult = 1 + Math.min(0.25, this.mineStreak * 0.05);
    const hardness = BLOCK_DATA[t].hardness || 1.0;
    const progressInc = (1.0 / 60.0) * this.player.mine_mult * evalMine.effMult * comboMult;
    const cur = (this.world.damage_map.get(key) || 0.0) + progressInc;
    this.world.damage_map.set(key, cur);

    this.player.swingAnim = 6;
    this.soundTimer++;

    if (this.soundTimer % 10 === 0) {
      this.sound.play(`mine_${getBlockMaterial(t)}`, 0.08);
      this.particles.push(new Particle(tgx * TILE_SIZE + 16, tgy * TILE_SIZE + 16, (Math.random() - 0.5) * 3, -1 - Math.random() * 2, BLOCK_DATA[t].color, 4, 18));
    }

    if (cur >= hardness) {
      this.sound.play(`break_${getBlockMaterial(t)}`, 0.08);
      this.mineStreak = Math.min(5, this.mineStreak + 1);
      this.mineStreakTimer = 150;
      this.screenShake = Math.max(this.screenShake, 1.8);

      const sel = this.player.inv.getSelected();
      const idata = sel ? (ITEM_DEFINITIONS[sel.item] || {}) : {};
      const xpMult = (this.player.inv.countItem("Magnetosphere Ring") > 0) ? 1.25 : 1.0;

      const harvestTile = (hx, hy) => {
        if (hx < 0 || hx >= this.world.width || hy < 0 || hy >= this.world.height) return;
        const ht = this.world.getTile(hx, hy);
        if (ht === AIR || ht === LAVA || !BLOCK_DATA[ht]) return;
        const hEval = evaluateMiningInteraction(this.player, ht);
        if (!hEval.canDamage) return;
        if (hEval.canDrop && BLOCK_DATA[ht].drop) {
          let qty = 1;
          if (this.player.pClass === "Miner" && BLOCK_DATA[ht].xp && Math.random() < 0.18) {
            qty = 2;
            this.sound.play("bonus");
            this.floatTexts.push(new FloatingText(hx * TILE_SIZE, hy * TILE_SIZE - 16, "BONUS ORE!", COLOR_GOLD, 50));
          }
          if (!this.player.inv.addItem(BLOCK_DATA[ht].drop, qty)) {
            this.floatTexts.push(new FloatingText(hx * TILE_SIZE, hy * TILE_SIZE - 14, "INVENTORY FULL!", COLOR_HP, 45));
          }
          this.player.addXp(Math.round((BLOCK_DATA[ht].xp || 4) * xpMult), this.floatTexts, this.sound);
        }
        this.world.setTile(hx, hy, AIR);
        this.world.damage_map.delete(`${hx},${hy}`);
        for (let i = 0; i < 4; i++) {
          this.particles.push(new Particle(hx * TILE_SIZE + 16, hy * TILE_SIZE + 16, (Math.random() - 0.5) * 4, -2 * Math.random(), BLOCK_DATA[ht].color, 4, 20));
        }
      };

      if (idata.aoe) {
        for (let dx = -idata.aoe; dx <= idata.aoe; dx++) {
          for (let dy = -idata.aoe; dy <= idata.aoe; dy++) {
            harvestTile(tgx + dx, tgy + dy);
          }
        }
      } else if (idata.veinMiner && BLOCK_DATA[t].xp) {
        const targetId = t;
        const queue = [[tgx, tgy]];
        const visited = new Set([`${tgx},${tgy}`]);
        let minedCount = 0;
        while (queue.length > 0 && minedCount < 16) {
          const [cx, cy] = queue.shift();
          harvestTile(cx, cy);
          minedCount++;
          for (const [nx, ny] of [[cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]]) {
            if (nx < 0 || nx >= this.world.width || ny < 0 || ny >= this.world.height) continue;
            const k = `${nx},${ny}`;
            if (!visited.has(k) && this.world.getTile(nx, ny) === targetId) {
              visited.add(k);
              queue.push([nx, ny]);
            }
          }
        }
      } else {
        harvestTile(tgx, tgy);
      }
    }
  }

  getActiveHazardStatus() {
    if (!this.player) return null;
    const pTy = Math.floor(this.player.y / TILE_SIZE);
    const chest = this.player.inv.armor.chest;
    const hasExosuit = (chest === "Core Exosuit");
    const hasAcidSuit = (chest === "Acid-Resistant Suit") || hasExosuit;
    const hasThermal = (chest === "Thermal Suit") || hasAcidSuit;
    const hasOxygen = (this.player.inv.countItem("Oxygen Tank") > 0) || hasExosuit;

    if (this.world.current_planet !== "Earth") {
      const haz = PLANET_DATA[this.world.current_planet]?.hazard || "";
      let safe = true;
      if (haz.includes("Vacuum") && !hasOxygen) safe = false;
      else if ((haz.includes("Acid") || haz.includes("Toxic")) && !hasAcidSuit) safe = false;
      else if ((haz.includes("Radiation") || haz.includes("Volcanic") || haz.includes("Flares")) && !hasThermal) safe = false;
      else if ((haz.includes("Cold") || haz.includes("Cryo") || haz.includes("Freeze")) && !hasThermal) safe = false;
      else if (haz.includes("Crush") && !hasExosuit) safe = false;
      return { label: haz, safe };
    }

    if (pTy >= OUTER_CORE_BOTTOM) {
      return { label: "330 GPa Crush", safe: hasExosuit };
    }
    if (pTy >= UPPER_MANTLE_BOTTOM) {
      return { label: "Mantle Heat", safe: hasThermal };
    }
    return null;
  }

  processEnvironmentalHazards() {
    const pTy = Math.floor(this.player.y / TILE_SIZE);
    const chest = this.player.inv.armor.chest;
    const boots = this.player.inv.armor.boots;

    const hasExosuit = (chest === "Core Exosuit");
    const hasAcidSuit = (chest === "Acid-Resistant Suit") || hasExosuit;
    const hasThermal = (chest === "Thermal Suit") || hasAcidSuit;
    const hasStriders = (boots === "Core Striders") || hasExosuit;
    const hasOxygen = (this.player.inv.countItem("Oxygen Tank") > 0) || hasExosuit;

    if (this.world.current_planet !== "Earth") {
      const haz = PLANET_DATA[this.world.current_planet]?.hazard || "";
      if (haz.includes("Vacuum") && !hasOxygen && Math.random() < 0.08) {
        this.player.hp -= 1.2;
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "OXYGEN DEPRIVATION!", COLOR_CYAN));
      } else if ((haz.includes("Acid") || haz.includes("Toxic")) && !hasAcidSuit && Math.random() < 0.08) {
        this.player.hp -= 1.5;
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "CORROSIVE ATMOSPHERE!", COLOR_EXP));
      } else if ((haz.includes("Radiation") || haz.includes("Volcanic") || haz.includes("Flares")) && !hasThermal && Math.random() < 0.08) {
        this.player.hp -= 1.8;
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "THERMAL RADIATION!", COLOR_HEAT));
      } else if ((haz.includes("Cold") || haz.includes("Cryo") || haz.includes("Freeze")) && !hasThermal && Math.random() < 0.08) {
        this.player.hp -= 1.4;
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "CRYOGENIC FREEZE!", COLOR_CYAN));
      } else if (haz.includes("Crush") && !hasExosuit && Math.random() < 0.1) {
        this.player.hp -= 3.5;
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "GRAVITY CRUSH!", COLOR_PRESSURE));
      }
    } else {
      if (pTy >= OUTER_CORE_BOTTOM && !hasExosuit && Math.random() < 0.15) {
        this.player.hp -= 4.0;
        this.sound.play("hurt");
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "PRESSURE CRUSH!", COLOR_PRESSURE));
      } else if (pTy >= UPPER_MANTLE_BOTTOM && !hasThermal && Math.random() < 0.15) {
        this.player.hp -= 1.5;
        this.sound.play("hurt");
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "EXTREME HEAT!", COLOR_HEAT));
      }
    }

    if (this.player.inLava && !hasStriders) {
      this.player.hp -= 1.5;
      if (Math.random() < 0.2) this.sound.play("hurt");
    }

    if (this.player.hp <= 0) {
      this.respawnPlayer();
    }
  }

  // ===========================================================================
  // RECIPE FILTERING
  // ===========================================================================

  isRecipeCraftable(rec) {
    if (!this.player) return false;
    const reqStation = rec.station || "hand";
    if (!this.checkStationOk(reqStation)) return false;
    if (!this.player.inv.canCraftRecipe(rec.req, rec.result)) return false;
    for (const [rk, ramt] of Object.entries(rec.req)) {
      if (this.player.inv.countItem(rk) < ramt) return false;
    }
    return true;
  }

  getFilteredRecipes() {
    return RECIPES.filter((r) => {
      const resName = BLOCK_DATA[r.result]?.name || String(r.result);
      if (this.searchQuery.trim() && !resName.toLowerCase().includes(this.searchQuery.toLowerCase())) return false;
      if (this.craftOnlyAvailable && !this.isRecipeCraftable(r)) return false;
      if (this.craftCategory !== "ALL") {
        const idata = ITEM_DEFINITIONS[r.result] || {};
        if (this.craftCategory === "TOOLS" && !["tool", "scanner", "explosive", "accessory", "special"].includes(idata.type)) return false;
        if (this.craftCategory === "WEAPONS" && !["weapon", "ranged", "magic"].includes(idata.type)) return false;
        if (this.craftCategory === "ARMOR" && idata.type !== "armor") return false;
        if (this.craftCategory === "ROCKETS" && idata.type !== "rocket") return false;
        if (this.craftCategory === "TECH" && !["material", "consumable", "victory"].includes(idata.type)) return false;
        if (this.craftCategory === "BLOCKS" && typeof r.result !== "number") return false;
      }
      return true;
    });
  }

  // ===========================================================================
  // INPUT LISTENERS & DISPATCHERS
  // ===========================================================================

  setupListeners() {
    window.addEventListener("keydown", (e) => {
      this.keys[e.code] = true;

      if (this.state === "PLAYING" && ["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
        e.preventDefault();
      }

      if (this.state === "CREATE_WORLD" && this.nameInputActive) {
        if (e.key === "Enter") this.nameInputActive = false;
        else if (e.key === "Backspace") this.inputWorldName = this.inputWorldName.slice(0, -1);
        else if (this.inputWorldName.length < 18 && e.key.length === 1) this.inputWorldName += e.key;
        return;
      }

      if (this.state === "INVENTORY" && this.searchActive) {
        if (e.key === "Enter" || e.key === "Escape") this.searchActive = false;
        else if (e.key === "Backspace") {
          this.searchQuery = this.searchQuery.slice(0, -1);
          this.recipeScrollOffset = 0;
        } else if (this.searchQuery.length < 20 && e.key.length === 1) {
          this.searchQuery += e.key;
          this.recipeScrollOffset = 0;
        }
        return;
      }

      if (e.code === "KeyE" || e.code === "KeyI" || e.code === "Tab") {
        if (e.code === "Tab") e.preventDefault();
        if (this.state === "PLAYING") {
          this.mouse.down = false;
          this.state = "INVENTORY";
          this.sound.play("click");
        } else if (this.state === "INVENTORY") {
          if (this.cursorItem) {
            this.player.inv.addItem(this.cursorItem.item, this.cursorItem.count);
            this.cursorItem = null;
          }
          this.selectedInvSlot = null;
          this.searchActive = false;
          this.state = "PLAYING";
          this.sound.play("click");
        }
      }

      if (e.code === "Escape") {
        if (this.state === "INVENTORY" || this.state === "STAR_MAP") {
          if (this.cursorItem) {
            this.player.inv.addItem(this.cursorItem.item, this.cursorItem.count);
            this.cursorItem = null;
          }
          this.selectedInvSlot = null;
          this.searchActive = false;
          this.state = "PLAYING";
          this.sound.play("click");
        } else if (this.state === "CONTROLS") {
          this.state = this.controlsReturnState || "MENU";
          this.sound.play("click");
        } else if (this.state === "PLAYING") {
          this.mouse.down = false;
          this.state = "PAUSE";
          this.sound.play("click");
        } else if (this.state === "PAUSE") {
          this.state = "PLAYING";
          this.sound.play("click");
        }
      }

      if (this.state === "PLAYING" && this.player) {
        if (e.code === "ShiftLeft" || e.code === "ShiftRight" || e.code === "KeyQ") {
          this.player.triggerDash(this.keys, this.sound, this.particles);
        }

        if (e.code === "KeyF") {
          this.quickPlaceTorch();
        }

        if (e.code === "KeyM") {
          this.showMinimap = !this.showMinimap;
          this.sound.play("click");
        }

        if (e.code === "KeyH") {
          if (!this.useConsumableItem("Health Potion")) {
            this.useConsumableItem("Hyper-Shield Flask");
          }
        }

        if (e.code.startsWith("Digit") || e.code.startsWith("Numpad")) {
          const d = parseInt(e.key, 10);
          if (!isNaN(d)) {
            this.player.inv.selectedHotbar = (d === 0) ? 9 : d - 1;
            this.sound.play("click");
          }
        }
      }
    });

    window.addEventListener("keyup", (e) => {
      this.keys[e.code] = false;
    });

    window.addEventListener("blur", () => {
      this.keys = {};
      this.mouse.down = false;
      this.mouse.rightDown = false;
    });

    const getCanvasPos = (e) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = SCREEN_WIDTH / (rect.width || SCREEN_WIDTH);
      const sy = SCREEN_HEIGHT / (rect.height || SCREEN_HEIGHT);
      return { x: (e.clientX - rect.left) * sx, y: (e.clientY - rect.top) * sy };
    };

    const getTouchPos = (touch) => {
      const rect = this.canvas.getBoundingClientRect();
      const sx = SCREEN_WIDTH / (rect.width || SCREEN_WIDTH);
      const sy = SCREEN_HEIGHT / (rect.height || SCREEN_HEIGHT);
      return { x: (touch.clientX - rect.left) * sx, y: (touch.clientY - rect.top) * sy };
    };

    const pointInPaddedRect = (px, py, btn) => {
      const p = btn.pad || 0;
      return px >= btn.x - p && px <= btn.x + btn.w + p &&
             py >= btn.y - p && py <= btn.y + btn.h + p;
    };

    const getTouchButtonId = (px, py) => {
      for (const [key, btn] of Object.entries(TOUCH_CONTROLS)) {
        if (pointInPaddedRect(px, py, btn)) return btn.id;
      }
      return null;
    };

    this.canvas.addEventListener("mousemove", (e) => {
      const pos = getCanvasPos(e);
      this.mouse.x = pos.x;
      this.mouse.y = pos.y;
      if (this.state === "PLAYING" && !this.isTouchDevice) {
        this.lockedTargetTile = {
          tx: Math.floor((pos.x + this.camX) / TILE_SIZE),
          ty: Math.floor((pos.y + this.camY) / TILE_SIZE)
        };
      }
    });

    this.canvas.addEventListener("mousedown", (e) => {
      try { this.sound.init(); } catch (err) {}
      const pos = getCanvasPos(e);
      this.mouse.x = pos.x;
      this.mouse.y = pos.y;
      if (this.state === "PLAYING" && !this.isTouchDevice) {
        this.lockedTargetTile = {
          tx: Math.floor((pos.x + this.camX) / TILE_SIZE),
          ty: Math.floor((pos.y + this.camY) / TILE_SIZE)
        };
      }
      if (e.button === 0) {
        this.mouse.down = true;
        this.handleLeftClick();
      } else if (e.button === 2) {
        this.mouse.rightDown = true;
        this.handleRightClick();
      }
    });

    this.canvas.addEventListener("mouseup", (e) => {
      if (e.button === 0) this.mouse.down = false;
      if (e.button === 2) this.mouse.rightDown = false;
    });

    this.canvas.addEventListener("contextmenu", (e) => e.preventDefault());

    this.canvas.addEventListener("wheel", (e) => {
      if (this.state === "PLAYING" && this.player) {
        this.player.inv.selectedHotbar = (this.player.inv.selectedHotbar + (e.deltaY > 0 ? 1 : -1) + 10) % 10;
      } else if (this.state === "INVENTORY") {
        const maxScroll = Math.max(0, this.getFilteredRecipes().length - 8);
        this.recipeScrollOffset = Math.max(0, Math.min(maxScroll, this.recipeScrollOffset + (e.deltaY > 0 ? 1 : -1)));
      } else if (this.state === "STAR_MAP") {
        this.planetScrollOffset = Math.max(0, Math.min(PLANET_ORDER.length - 4, this.planetScrollOffset + (e.deltaY > 0 ? 1 : -1)));
      } else if (this.state === "WORLD_SELECT") {
        const maxWScroll = Math.max(0, this.worldsList.length - 5);
        this.worldScrollOffset = Math.max(0, Math.min(maxWScroll, this.worldScrollOffset + (e.deltaY > 0 ? 1 : -1)));
      }
    });

    // Touch Event Handling with Gesture Buffering
    this.canvas.addEventListener("touchstart", (e) => {
      e.preventDefault();
      try { this.sound.init(); } catch (err) {}
      this.isTouchDevice = true;

      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const pos = getTouchPos(t);

        if (this.state === "INVENTORY") {
          this.invTouchStartY = pos.y;
          this.invTouchStartX = pos.x;
          this.invTouchStartOffset = this.recipeScrollOffset;
          this.invHasDragged = false;
          this.activeTouches.set(t.identifier, { type: "inv_ui", ...pos });
          continue;
        }

        if (this.state !== "PLAYING") {
          this.mouse.x = pos.x;
          this.mouse.y = pos.y;
          this.activeTouches.set(t.identifier, { type: "menu", ...pos });
          this.handleLeftClick();
          continue;
        }

        const btnId = getTouchButtonId(pos.x, pos.y);
        if (btnId) {
          this.activeTouches.set(t.identifier, { type: btnId, ...pos });

          if (btnId === "left")  this.keys["KeyA"] = true;
          if (btnId === "right") this.keys["KeyD"] = true;
          if (btnId === "jump")  this.keys["KeyW"] = true;
          if (btnId === "inv") {
            this.state = "INVENTORY";
            this.sound.play("click");
          }
          if (btnId === "heal") {
            if (!this.useConsumableItem("Health Potion")) {
              this.useConsumableItem("Hyper-Shield Flask");
            }
          }
          if (btnId === "mine") {
            this.mouse.down = true;
            if (!this.lockedTargetTile) {
              const aheadX = this.player.x + (this.player.facingRight ? this.player.w + 14 : -14);
              this.lockedTargetTile = {
                tx: Math.floor(aheadX / TILE_SIZE),
                ty: Math.floor((this.player.y + this.player.h / 2) / TILE_SIZE)
              };
            }
          }
          if (btnId === "place") {
            this.handleRightClick();
          }
          continue;
        }

        const hotbarY = SCREEN_HEIGHT - 68;
        const hotbarStartX = SCREEN_WIDTH / 2 - 240;
        if (pos.y >= hotbarY - 6 && pos.y <= hotbarY + 56 && pos.x >= hotbarStartX && pos.x <= hotbarStartX + 480) {
          const clickedIdx = Math.floor((pos.x - hotbarStartX) / 48);
          if (clickedIdx >= 0 && clickedIdx < 10) {
            this.player.inv.selectedHotbar = clickedIdx;
            this.sound.play("click");
            this.activeTouches.set(t.identifier, { type: "hotbar", ...pos });
            continue;
          }
        }

        const targetWorldX = pos.x + this.camX;
        const targetWorldY = pos.y + this.camY;
        const tx = Math.floor(targetWorldX / TILE_SIZE);
        const ty = Math.floor(targetWorldY / TILE_SIZE);
        const sel = this.player.inv.getSelected();
        const dist = Math.hypot(targetWorldX - (this.player.x + this.player.w / 2), targetWorldY - (this.player.y + this.player.h / 2));

        let tappedEnemy = false;
        const enemyTouchPad = 28;
        for (const e of this.enemies) {
          if (targetWorldX >= e.x - enemyTouchPad && targetWorldX <= e.x + e.w + enemyTouchPad &&
              targetWorldY >= e.y - enemyTouchPad && targetWorldY <= e.y + e.h + enemyTouchPad) {
            this.performPlayerAttack(e.x + e.w / 2, e.y + e.h / 2);
            tappedEnemy = true;
            break;
          }
        }
        if (tappedEnemy) continue;

        this.lockedTargetTile = { tx, ty };

        const isBlock = (sel && typeof sel.item === "number" && BLOCK_DATA[sel.item]) || (sel && sel.item === "Obsidian");
        if (dist <= 190 && isBlock && this.world.getTile(tx, ty) === AIR) {
          this.handleRightClick();
          continue;
        }

        this.activeTouches.set(t.identifier, { type: "world", ...pos });
        this.mouse.down = true;
      }
    }, { passive: false });

    this.canvas.addEventListener("touchmove", (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const pos = getTouchPos(t);
        const existing = this.activeTouches.get(t.identifier);
        if (!existing) continue;

        if (existing.type === "left" || existing.type === "right") {
          const newBtnId = getTouchButtonId(pos.x, pos.y);
          if (newBtnId === "left" && existing.type !== "left") {
            this.keys["KeyD"] = false;
            this.keys["KeyA"] = true;
            existing.type = "left";
          } else if (newBtnId === "right" && existing.type !== "right") {
            this.keys["KeyA"] = false;
            this.keys["KeyD"] = true;
            existing.type = "right";
          }
        }

        if (this.state === "INVENTORY" && existing.type === "inv_ui" && this.invTouchStartY !== undefined) {
          const dy = pos.y - this.invTouchStartY;
          if (Math.abs(dy) > 8) {
            this.invHasDragged = true;
            const maxScroll = Math.max(0, this.getFilteredRecipes().length - 8);
            const step = Math.round(-dy / 28);
            this.recipeScrollOffset = Math.max(0, Math.min(maxScroll, this.invTouchStartOffset + step));
          }
        }

        if (existing.type === "world") {
          this.lockedTargetTile = {
            tx: Math.floor((pos.x + this.camX) / TILE_SIZE),
            ty: Math.floor((pos.y + this.camY) / TILE_SIZE)
          };
        }
      }
    }, { passive: false });

    const handleTouchEnd = (e) => {
      e.preventDefault();
      for (let i = 0; i < e.changedTouches.length; i++) {
        const t = e.changedTouches[i];
        const existing = this.activeTouches.get(t.identifier);
        const pos = getTouchPos(t);

        if (this.state === "INVENTORY" && existing && existing.type === "inv_ui" && !this.invHasDragged) {
          this.mouse.x = pos.x;
          this.mouse.y = pos.y;
          this.handleLeftClick();
        }

        if (this.state === "INVENTORY") {
          this.invTouchStartY = undefined;
          this.invHasDragged = false;
        }

        if (existing) {
          if (existing.type === "left")  this.keys["KeyA"] = false;
          if (existing.type === "right") this.keys["KeyD"] = false;
          if (existing.type === "jump")  this.keys["KeyW"] = false;
          if (existing.type === "mine" || existing.type === "world") {
            this.mouse.down = false;
          }
          this.activeTouches.delete(t.identifier);
        }
      }

      if (this.activeTouches.size === 0) {
        this.keys["KeyA"] = false;
        this.keys["KeyD"] = false;
        this.keys["KeyW"] = false;
        this.mouse.down = false;
      }
    };

    this.canvas.addEventListener("touchend", handleTouchEnd, { passive: false });
    this.canvas.addEventListener("touchcancel", handleTouchEnd, { passive: false });
  }

  // ===========================================================================
  // CLICK LOGIC
  // ===========================================================================

  _inRect(mx, my, x, y, w, h) {
    return mx >= x && mx <= x + w && my >= y && my <= y + h;
  }

  handleLeftClick() {
    const mx = this.mouse.x;
    const my = this.mouse.y;

    if (this.state === "MENU") {
      if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 175, 270, 350, 50)) {
        this.loadSectorIndex();
        this.deleteConfirmPending = false;
        this.state = "WORLD_SELECT";
        this.sound.play("click");
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 175, 334, 170, 42)) {
        this.controlsReturnState = "MENU";
        this.state = "CONTROLS";
        this.sound.play("click");
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 5, 334, 170, 42)) {
        this.sound.toggleMute();
        this.sound.play("click");
      }
    } else if (this.state === "WORLD_SELECT") {
      const maxWScroll = Math.max(0, this.worldsList.length - 5);
      if (this.worldsList.length > 5) {
        if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 286, 40, 32, 30)) {
          this.worldScrollOffset = Math.max(0, this.worldScrollOffset - 1);
          this.sound.play("click");
          return;
        }
        if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 324, 40, 32, 30)) {
          this.worldScrollOffset = Math.min(maxWScroll, this.worldScrollOffset + 1);
          this.sound.play("click");
          return;
        }
      }

      const visibleCount = Math.min(5, Math.max(0, this.worldsList.length - this.worldScrollOffset));
      for (let idx = 0; idx < visibleCount; idx++) {
        const realIdx = this.worldScrollOffset + idx;
        const cardX = SCREEN_WIDTH / 2 - 340;
        const cardY = 104 + idx * 96;

        // Direct PLAY button inside card
        if (this._inRect(mx, my, cardX + 566, cardY + 21, 94, 40)) {
          this.selectedWorldIdx = realIdx;
          this.deleteConfirmPending = false;
          this.loadSectorGame(this.worldsList[realIdx].id);
          return;
        }

        if (this._inRect(mx, my, cardX, cardY, 680, 82)) {
          const now = performance.now();
          if (this.lastWorldClickIdx === realIdx && now - this.lastWorldClickTime < 380) {
            this.selectedWorldIdx = realIdx;
            this.deleteConfirmPending = false;
            this.loadSectorGame(this.worldsList[realIdx].id);
            return;
          }
          this.selectedWorldIdx = realIdx;
          this.lastWorldClickIdx = realIdx;
          this.lastWorldClickTime = now;
          this.deleteConfirmPending = false;
          this.sound.play("click");
          return;
        }
      }

      if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 340, 626, 162, 44)) {
        this.deleteConfirmPending = false;
        if (this.worldsList.length > 0) {
          const targetSector = this.worldsList[this.selectedWorldIdx] || this.worldsList[0];
          this.loadSectorGame(targetSector.id);
        } else {
          this.state = "CREATE_WORLD";
          this.inputWorldName = "Sector 1";
          this.sound.play("click");
        }
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 168, 626, 162, 44)) {
        this.deleteConfirmPending = false;
        this.state = "CREATE_WORLD";
        this.inputWorldName = `Sector ${this.worldsList.length + 1}`;
        this.sound.play("click");
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 4, 626, 162, 44)) {
        if (this.worldsList.length > 0) {
          if (!this.deleteConfirmPending) {
            this.deleteConfirmPending = true;
            this.sound.play("click");
          } else {
            this.deleteSelectedSector();
          }
        }
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 176, 626, 164, 44)) {
        this.deleteConfirmPending = false;
        this.state = "MENU";
        this.sound.play("click");
      } else {
        this.deleteConfirmPending = false;
      }
    } else if (this.state === "CREATE_WORLD") {
      const nameBox = { x: SCREEN_WIDTH / 2 - 210, y: 128, w: 420, h: 46 };
      this.nameInputActive = this._inRect(mx, my, nameBox.x, nameBox.y, nameBox.w, nameBox.h);
      if (this.nameInputActive && this.isTouchDevice) {
        const entered = window.prompt("Enter Sector Name:", this.inputWorldName);
        if (entered !== null) this.inputWorldName = entered.slice(0, 18) || "New Sector";
        this.nameInputActive = false;
      }

      const clist = Object.keys(CLASSES);
      for (let i = 0; i < clist.length; i++) {
        const cx = SCREEN_WIDTH / 2 - 325 + i * 166;
        if (this._inRect(mx, my, cx, 214, 152, 256)) {
          this.selectedCreateClass = clist[i];
          this.sound.play("click");
        }
      }

      if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 220, 526, 215, 52)) {
        this.nameInputActive = false;
        this.newWorldGame(this.inputWorldName, this.selectedCreateClass);
        this.sound.play("craft");
      } else if (this._inRect(mx, my, SCREEN_WIDTH / 2 + 5, 526, 215, 52)) {
        this.nameInputActive = false;
        this.state = "WORLD_SELECT";
        this.sound.play("click");
      }
    } else if (this.state === "PLAYING") {
      // Desktop Quick-Action Toolbar
      if (!this.isTouchDevice) {
        if (this._inRect(mx, my, 954, 12, 80, 32)) {
          this.mouse.down = false;
          this.state = "INVENTORY";
          this.sound.play("click");
          return;
        }
        if (this._inRect(mx, my, 1040, 12, 82, 32)) {
          this.mouse.down = false;
          if (!this.useConsumableItem("Health Potion")) {
            this.useConsumableItem("Hyper-Shield Flask");
          }
          return;
        }
        if (this._inRect(mx, my, 1128, 12, 66, 32)) {
          this.mouse.down = false;
          this.showMinimap = !this.showMinimap;
          this.sound.play("click");
          return;
        }
        if (this._inRect(mx, my, 1200, 12, 30, 32)) {
          this.mouse.down = false;
          this.controlsReturnState = "PLAYING";
          this.state = "CONTROLS";
          this.sound.play("click");
          return;
        }
        if (this._inRect(mx, my, 1236, 12, 30, 32)) {
          this.mouse.down = false;
          this.sound.toggleMute();
          this.sound.play("click");
          return;
        }
      }

      const hotbarY = SCREEN_HEIGHT - 62;
      const hotbarStartX = SCREEN_WIDTH / 2 - 240;
      if (this._inRect(mx, my, SCREEN_WIDTH / 2 - 248, SCREEN_HEIGHT - 68, 496, 56)) {
        this.mouse.down = false;
        if (my >= hotbarY && my <= hotbarY + 44 && mx >= hotbarStartX && mx <= hotbarStartX + 480) {
          const clickedIdx = Math.floor((mx - hotbarStartX) / 48);
          if (clickedIdx >= 0 && clickedIdx < 10) {
            this.player.inv.selectedHotbar = clickedIdx;
            this.sound.play("click");
          }
        }
        return;
      }

      const worldMx = mx + this.camX;
      const worldMy = my + this.camY;
      const sel = this.player.inv.getSelected();

      if (sel && sel.item === "Dynamite") {
        if (this.player.attackCooldown <= 0) {
          this.player.attackCooldown = 22;
          this.player.inv.removeItem("Dynamite", 1);
          this.projectiles.push(new Projectile(this.player.x + 10, this.player.y + 10, worldMx, worldMy, 150, "dynamite"));
          this.sound.play("jump");
          return;
        }
      }

      const attacked = this.performPlayerAttack(worldMx, worldMy);
      if (attacked) return;

      this.lockedTargetTile = {
        tx: Math.floor(worldMx / TILE_SIZE),
        ty: Math.floor(worldMy / TILE_SIZE)
      };
    } else if (this.state === "INVENTORY") {
      this.handleInventoryClick(mx, my, 1);
    } else if (this.state === "STAR_MAP") {
      this.handleStarMapClick(mx, my);
    } else if (this.state === "CONTROLS") {
      if (
        this._inRect(mx, my, SCREEN_WIDTH / 2 + 348, 80, 30, 30) ||
        this._inRect(mx, my, SCREEN_WIDTH / 2 - 90, 590, 180, 42)
      ) {
        this.state = this.controlsReturnState || "MENU";
        this.sound.play("click");
      }
    } else if (this.state === "PAUSE") {
      const bx = SCREEN_WIDTH / 2 - 165;
      const bw = 330;
      const bh = 42;
      if (this._inRect(mx, my, bx, 215, bw, bh)) {
        this.state = "PLAYING";
        this.sound.play("click");
      } else if (this._inRect(mx, my, bx, 269, bw, bh)) {
        this.saveCurrentSector();
        this.floatTexts.push(new FloatingText(this.player.x, this.player.y, "SECTOR SAVED!", COLOR_GOLD));
        this.sound.play("craft");
      } else if (this._inRect(mx, my, bx, 323, bw, bh)) {
        this.sound.toggleMute();
        this.sound.play("click");
      } else if (this._inRect(mx, my, bx, 377, bw, bh)) {
        this.controlsReturnState = "PAUSE";
        this.state = "CONTROLS";
        this.sound.play("click");
      } else if (this._inRect(mx, my, bx, 431, bw, bh)) {
        this.saveCurrentSector();
        this.loadSectorIndex();
        this.deleteConfirmPending = false;
        this.state = "WORLD_SELECT";
        this.sound.play("click");
      }
    }
  }

  handleRightClick() {
    if (this.state === "PLAYING" && this.player) {
      const sel = this.player.inv.getSelected();
      const idata = sel ? (ITEM_DEFINITIONS[sel.item] || {}) : {};
      const target = this.getAimTarget();
      const inWorld = target && target.tx >= 0 && target.tx < this.world.width && target.ty >= 0 && target.ty < this.world.height;
      const pDist = inWorld
        ? Math.hypot(
            (target.tx * TILE_SIZE + 16) - (this.player.x + this.player.w / 2),
            (target.ty * TILE_SIZE + 16) - (this.player.y + this.player.h / 2)
          )
        : Infinity;

      // Always prioritize interactive world stations/chests when clicked within reach
      if (inWorld && pDist <= 195) {
        const clickedBlock = this.world.getTile(target.tx, target.ty);
        if (clickedBlock === CHEST) {
          this.lootChest(target.tx, target.ty);
          return;
        } else if (clickedBlock === HOLO_TERMINAL) {
          this.respawnPoint = {
            x: target.tx * TILE_SIZE + 6,
            y: (target.ty - 1) * TILE_SIZE,
            planet: this.world.current_planet
          };
          this.sound.play("warp");
          this.shockwaves.push(new Shockwave(target.tx * TILE_SIZE + 16, target.ty * TILE_SIZE + 16, 70, COLOR_CYAN, 20));
          this.floatTexts.push(new FloatingText(target.tx * TILE_SIZE, target.ty * TILE_SIZE - 12, "RESPAWN POINT SET!", COLOR_CYAN, 75));
          this.saveCurrentSector();
          return;
        } else if (clickedBlock === LAUNCHPAD) {
          this.state = "STAR_MAP";
          this.sound.play("click");
          return;
        } else if ([WORKBENCH, FURNACE, ASSEMBLER, PARTICLE_COLLIDER].includes(clickedBlock)) {
          this.state = "INVENTORY";
          this.sound.play("click");
          return;
        }
      }

      if (idata.type === "consumable") {
        this.useConsumableItem(sel.item);
        return;
      }

      if (idata.type === "weapon" || idata.type === "ranged" || idata.type === "magic") {
        const targetX = target ? (target.tx * TILE_SIZE + 16) : (this.player.x + (this.player.facingRight ? 60 : -60));
        const targetY = target ? (target.ty * TILE_SIZE + 16) : (this.player.y + this.player.h / 2);
        this.performPlayerAttack(targetX, targetY);
        return;
      }

      if (!inWorld) return;

      // Special Gadgets: Warp Grapple (Blink) & Terra-Shaper (Instant Bridge)
      if (sel && sel.item === "Warp Grapple") {
        if (this.player.warpCooldown <= 0 && pDist <= 320 && target.ty >= 1) {
          const b0 = this.world.getTile(target.tx, target.ty);
          const b1 = this.world.getTile(target.tx, target.ty - 1);
          if (!isTileSolid(b0) && !isTileSolid(b1)) {
            this.player.x = target.tx * TILE_SIZE + 6;
            this.player.y = (target.ty - 1) * TILE_SIZE;
            this.player.vy = 0;
            this.player.warpCooldown = 40;
            this.sound.play("warp");
            this.shockwaves.push(new Shockwave(this.player.x + 10, this.player.y + 20, 64, "#c864ff", 18));
            for (let i = 0; i < 14; i++) {
              this.particles.push(new Particle(this.player.x + 10, this.player.y + 20, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, "#c864ff", 5, 25));
            }
          }
        }
        return;
      }

      if (sel && sel.item === "Terra-Shaper") {
        if (pDist > 220) return;
        if (this.player.inv.countItem(STONE_BRICKS) >= 1) {
          let placedAny = false;
          const pRect = { x: this.player.x, y: this.player.y, w: this.player.w, h: this.player.h };
          for (let dx = -2; dx <= 2; dx++) {
            const bx = target.tx + dx;
            const by = target.ty;
            if (bx < 0 || bx >= this.world.width) continue;
            const bRect = { x: bx * TILE_SIZE, y: by * TILE_SIZE, w: TILE_SIZE, h: TILE_SIZE };
            const overlaps = (bRect.x < pRect.x + pRect.w && bRect.x + bRect.w > pRect.x &&
                              bRect.y < pRect.y + pRect.h && bRect.y + bRect.h > pRect.y);
            if (!overlaps && this.world.getTile(bx, by) === AIR && this.player.inv.countItem(STONE_BRICKS) > 0) {
              this.world.setTile(bx, by, STONE_BRICKS);
              this.player.inv.removeItem(STONE_BRICKS, 1);
              placedAny = true;
            }
          }
          if (placedAny) this.sound.play("place");
        } else {
          this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 20, "Needs Stone Bricks!", COLOR_HP));
        }
        return;
      }

      if (pDist > 195) return;

      if (sel && sel.item === "Prospecting Scanner") {
        this.triggerRadarScanner();
        return;
      }

      const clickedBlock = this.world.getTile(target.tx, target.ty);

      let placeTx = target.tx;
      let placeTy = target.ty;
      if (clickedBlock !== AIR) {
        const offsets = [
          { dx: 0, dy: -1 },
          { dx: (this.player.x > target.tx * TILE_SIZE ? 1 : -1), dy: 0 },
          { dx: 0, dy: 1 },
          { dx: (this.player.x > target.tx * TILE_SIZE ? -1 : 1), dy: 0 }
        ];
        let foundAir = false;
        for (const off of offsets) {
          const nx = target.tx + off.dx;
          const ny = target.ty + off.dy;
          if (nx >= 0 && nx < this.world.width && ny >= 0 && ny < this.world.height && this.world.getTile(nx, ny) === AIR) {
            placeTx = nx;
            placeTy = ny;
            foundAir = true;
            break;
          }
        }
        if (!foundAir) return;
      }

      const blockIdToPlace = (sel && typeof sel.item === "number" && BLOCK_DATA[sel.item])
        ? sel.item
        : (sel && sel.item === "Obsidian") ? OBSIDIAN : null;

      if (blockIdToPlace !== null && this.world.getTile(placeTx, placeTy) === AIR) {
        const isNonSolid = !isTileSolid(blockIdToPlace);
        const placeRect = { x: placeTx * TILE_SIZE, y: placeTy * TILE_SIZE, w: TILE_SIZE, h: TILE_SIZE };
        const pRect = { x: this.player.x, y: this.player.y, w: this.player.w, h: this.player.h };

        const overlapsPlayer = (placeRect.x < pRect.x + pRect.w && placeRect.x + placeRect.w > pRect.x &&
                                placeRect.y < pRect.y + pRect.h && placeRect.y + placeRect.h > pRect.y);

        if (isNonSolid || !overlapsPlayer) {
          this.world.setTile(placeTx, placeTy, blockIdToPlace);
          this.player.inv.removeItem(sel.item, 1);
          this.sound.play("place");
          this.lockedTargetTile = { tx: placeTx, ty: placeTy };
        }
      }
    } else if (this.state === "INVENTORY") {
      this.handleInventoryClick(this.mouse.x, this.mouse.y, 3);
    }
  }

  handleInventoryClick(mx, my, btn) {
    // Close button
    if (this._inRect(mx, my, INV_UI_X + 798, INV_UI_Y + 10, 30, 30)) {
      if (this.cursorItem) {
        this.player.inv.addItem(this.cursorItem.item, this.cursorItem.count);
        this.cursorItem = null;
      }
      this.selectedInvSlot = null;
      this.searchActive = false;
      this.state = "PLAYING";
      this.sound.play("click");
      return;
    }

    const maxScroll = Math.max(0, this.getFilteredRecipes().length - 8);
    if (this._inRect(mx, my, INV_UI_X + 756, INV_UI_Y + 238, 28, 26)) {
      this.recipeScrollOffset = Math.max(0, this.recipeScrollOffset - 1);
      this.sound.play("click");
      return;
    }
    if (this._inRect(mx, my, INV_UI_X + 790, INV_UI_Y + 238, 28, 26)) {
      this.recipeScrollOffset = Math.min(maxScroll, this.recipeScrollOffset + 1);
      this.sound.play("click");
      return;
    }

    // Search field
    if (this._inRect(mx, my, INV_UI_X + 20, INV_UI_Y + 238, 146, 26)) {
      this.searchActive = true;
      this.sound.play("click");
      if (this.isTouchDevice) {
        const q = window.prompt("Search Recipes:", this.searchQuery);
        if (q !== null) {
          this.searchQuery = q.slice(0, 20);
          this.recipeScrollOffset = 0;
        }
        this.searchActive = false;
      }
      return;
    } else {
      this.searchActive = false;
    }

    // Category tabs
    const catDefs = [
      { id: "ALL", w: 40 },
      { id: "TOOLS", w: 54 },
      { id: "WEAPONS", w: 68 },
      { id: "ARMOR", w: 54 },
      { id: "TECH", w: 46 },
      { id: "ROCKETS", w: 66 },
      { id: "BLOCKS", w: 58 }
    ];
    let catX = INV_UI_X + 174;
    for (const c of catDefs) {
      if (this._inRect(mx, my, catX, INV_UI_Y + 238, c.w, 26)) {
        this.craftCategory = c.id;
        this.recipeScrollOffset = 0;
        this.sound.play("click");
        return;
      }
      catX += c.w + 4;
    }

    // READY (craftable-only) filter toggle
    if (this._inRect(mx, my, INV_UI_X + 592, INV_UI_Y + 238, 66, 26)) {
      this.craftOnlyAvailable = !this.craftOnlyAvailable;
      this.recipeScrollOffset = 0;
      this.sound.play("click");
      return;
    }

    // Inspector action button (USE / EQUIP)
    if (this.selectedInvSlot !== null && this.player.inv.slots[this.selectedInvSlot]) {
      const curItem = this.player.inv.slots[this.selectedInvSlot].item;
      const idata = ITEM_DEFINITIONS[curItem] || {};
      const cardX = INV_UI_X + 648;
      const cardY = INV_UI_Y + 60;
      const cardW = 172;
      const actBtn = { x: cardX + 12, y: cardY + 138, w: cardW - 24, h: 24 };

      if (this._inRect(mx, my, actBtn.x, actBtn.y, actBtn.w, actBtn.h)) {
        if (idata.type === "consumable") {
          this.useConsumableItem(curItem);
          if (!this.player.inv.slots[this.selectedInvSlot]) this.selectedInvSlot = null;
          return;
        } else if (idata.type === "armor") {
          const prev = this.player.inv.armor[idata.slot];
          this.player.inv.armor[idata.slot] = curItem;
          if (prev) {
            this.player.inv.slots[this.selectedInvSlot] = { item: prev, count: 1 };
          } else {
            this.player.inv.slots[this.selectedInvSlot] = null;
            this.selectedInvSlot = null;
          }
          this.sound.play("craft");
          return;
        }
      }
    }

    // Armor slots
    const armorSlots = ["helmet", "chest", "boots"];
    for (const aslot of armorSlots) {
      const arec = getArmorRect(aslot);
      if (this._inRect(mx, my, arec.x, arec.y, arec.w, arec.h)) {
        const equipped = this.player.inv.armor[aslot];
        if (this.selectedInvSlot !== null) {
          const src = this.player.inv.slots[this.selectedInvSlot];
          const idata = src ? ITEM_DEFINITIONS[src.item] : null;
          if (idata && idata.type === "armor" && idata.slot === aslot) {
            this.player.inv.armor[aslot] = src.item;
            this.player.inv.slots[this.selectedInvSlot] = equipped ? { item: equipped, count: 1 } : null;
            this.sound.play("place");
            this.selectedInvSlot = null;
            return;
          }
        } else if (equipped) {
          if (this.player.inv.addItem(equipped, 1)) {
            this.player.inv.armor[aslot] = null;
            this.sound.play("click");
          }
          return;
        }
      }
    }

    // 30 Inventory slots
    for (let i = 0; i < 30; i++) {
      const srec = getSlotRect(i);
      if (this._inRect(mx, my, srec.x, srec.y, srec.w, srec.h)) {
        const clickedSlot = this.player.inv.slots[i];

        // Right-click quick-use / quick-equip / quick-move
        if (btn === 3 && clickedSlot) {
          const idata = ITEM_DEFINITIONS[clickedSlot.item] || {};
          if (idata.type === "consumable") {
            this.useConsumableItem(clickedSlot.item);
          } else if (idata.type === "armor") {
            const prev = this.player.inv.armor[idata.slot];
            this.player.inv.armor[idata.slot] = clickedSlot.item;
            this.player.inv.slots[i] = prev ? { item: prev, count: 1 } : null;
            this.sound.play("craft");
          } else {
            const rangeStart = (i < 10) ? 10 : 0;
            const rangeEnd = (i < 10) ? 30 : 10;
            for (let t = rangeStart; t < rangeEnd; t++) {
              if (!this.player.inv.slots[t]) {
                this.player.inv.slots[t] = clickedSlot;
                this.player.inv.slots[i] = null;
                this.selectedInvSlot = null;
                this.sound.play("place");
                return;
              }
            }
          }
          return;
        }

        if (this.selectedInvSlot === null) {
          if (clickedSlot) {
            this.selectedInvSlot = i;
            this.sound.play("click");
          }
        } else if (this.selectedInvSlot === i) {
          this.selectedInvSlot = null;
          this.sound.play("click");
        } else {
          const source = this.player.inv.slots[this.selectedInvSlot];
          if (source) {
            if (!clickedSlot) {
              this.player.inv.slots[i] = source;
              this.player.inv.slots[this.selectedInvSlot] = null;
              this.selectedInvSlot = i;
              this.sound.play("place");
            } else if (this.player.inv._match(clickedSlot.item, source.item)) {
              clickedSlot.count += source.count;
              this.player.inv.slots[this.selectedInvSlot] = null;
              this.selectedInvSlot = i;
              this.sound.play("place");
            } else {
              const temp = this.player.inv.slots[i];
              this.player.inv.slots[i] = source;
              this.player.inv.slots[this.selectedInvSlot] = temp;
              this.selectedInvSlot = i;
              this.sound.play("place");
            }
          }
        }
        return;
      }
    }

    // Crafting rows
    const displayedRecipes = this.getFilteredRecipes();
    const visibleSlice = displayedRecipes.slice(this.recipeScrollOffset, this.recipeScrollOffset + 8);
    for (let idx = 0; idx < visibleSlice.length; idx++) {
      const rec = visibleSlice[idx];
      const recY = INV_UI_Y + 272 + idx * 34;
      const craftBtn = { x: INV_UI_X + 744, y: recY + 4, w: 68, h: 22 };

      if (this._inRect(mx, my, craftBtn.x, craftBtn.y, craftBtn.w, craftBtn.h)) {
        if (this.isRecipeCraftable(rec)) {
          for (const [rk, ramt] of Object.entries(rec.req)) {
            this.player.inv.removeItem(rk, ramt);
          }
          this.player.inv.addItem(rec.result, rec.count);
          if (rec.result === "Planetary Dynamo") this.gameWon = true;
          const rName = BLOCK_DATA[rec.result]?.name || String(rec.result);
          this.craftToastText = `Crafted ${rName} x${rec.count}`;
          this.craftToastTimer = 110;
          this.sound.play("craft");
        } else {
          this.sound.play("click");
        }
        return;
      }
    }
  }

  handleStarMapClick(mx, my) {
    if (this._inRect(mx, my, INV_UI_X + 798, INV_UI_Y + 10, 30, 30)) {
      this.state = "PLAYING";
      this.sound.play("click");
      return;
    }

    const maxOffset = Math.max(0, PLANET_ORDER.length - 4);
    if (this._inRect(mx, my, INV_UI_X + 720, INV_UI_Y + 12, 32, 28)) {
      this.planetScrollOffset = Math.max(0, this.planetScrollOffset - 1);
      this.sound.play("click");
      return;
    }
    if (this._inRect(mx, my, INV_UI_X + 758, INV_UI_Y + 12, 32, 28)) {
      this.planetScrollOffset = Math.min(maxOffset, this.planetScrollOffset + 1);
      this.sound.play("click");
      return;
    }

    const visiblePlanets = PLANET_ORDER.slice(this.planetScrollOffset, this.planetScrollOffset + 4);
    for (let idx = 0; idx < visiblePlanets.length; idx++) {
      const pKey = visiblePlanets[idx];
      const cardY = INV_UI_Y + 68 + idx * 116;
      const lBtn = { x: INV_UI_X + 678, y: cardY + 34, w: 120, h: 36 };
      if (this._inRect(mx, my, lBtn.x, lBtn.y, lBtn.w, lBtn.h)) {
        this.travelToPlanet(pKey);
        return;
      }
    }
  }

  // ===========================================================================
  // GAME UPDATE LOOP
  // ===========================================================================

  update() {
    this.uiTick++;
    if (this.craftToastTimer > 0) this.craftToastTimer--;
    if (this.saveToastTimer > 0) this.saveToastTimer--;
    if (this.missionToastTimer > 0) this.missionToastTimer--;

    if (this.state === "PLAYING" && this.player) {
      this.player.update(this.world, this.keys, this.sound, this.particles);
      this.processContinuousDigging();
      this.world.updateLiquids(this.particles, this.sound);
      this.processEnvironmentalHazards();

      if (this.mineStreakTimer > 0) {
        this.mineStreakTimer--;
        if (this.mineStreakTimer === 0) this.mineStreak = 0;
      }
      if (this.screenShake > 0.1) this.screenShake *= 0.82;
      else this.screenShake = 0;

      this.camX += (this.player.x - SCREEN_WIDTH / 2 - this.camX) * 0.12;
      this.camY += (this.player.y - SCREEN_HEIGHT / 2 - this.camY) * 0.12;
      this.camX = Math.max(0, Math.min(this.camX, this.world.width * TILE_SIZE - SCREEN_WIDTH));
      this.camY = Math.max(0, Math.min(this.camY, this.world.height * TILE_SIZE - SCREEN_HEIGHT));

      this.autoSaveTimer++;
      if (this.autoSaveTimer % 900 === 0) {
        this.saveCurrentSector();
      }

      for (let i = this.projectiles.length - 1; i >= 0; i--) {
        const p = this.projectiles[i];
        p.update(this.enemies);

        if (p.fromEnemy) {
          // Enemy projectile hits player
          if (
            p.x >= this.player.x && p.x <= this.player.x + this.player.w &&
            p.y >= this.player.y && p.y <= this.player.y + this.player.h
          ) {
            if (!this.player.invulnTimer || this.player.invulnTimer <= 0) {
              const hDef = ITEM_DEFINITIONS[this.player.inv.armor.helmet]?.defense || 0;
              const cDef = ITEM_DEFINITIONS[this.player.inv.armor.chest]?.defense || 0;
              const bDef = ITEM_DEFINITIONS[this.player.inv.armor.boots]?.defense || 0;
              const taken = Math.max(2, p.damage - (hDef + cDef + bDef));
              this.player.hp -= taken;
              this.player.invulnTimer = 30;
              this.screenShake = Math.max(this.screenShake, 4.0);
              this.sound.play("hurt");
              this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 12, `-${taken}`, COLOR_HP, 45));
              if (this.player.hp <= 0) this.respawnPlayer();
            }
            this.projectiles.splice(i, 1);
            continue;
          }
        } else {
          // Player projectile hits enemies
          let consumed = false;
          for (let j = this.enemies.length - 1; j >= 0; j--) {
            const e = this.enemies[j];
            if (p.hitTargets.has(e)) continue;
            if (p.x >= e.x && p.x <= e.x + e.w && p.y >= e.y && p.y <= e.y + e.h) {
              p.hitTargets.add(e);
              this._damageEnemy(e, j, p.damage, p.vx >= 0 ? 1 : -1, p.chill, false);
              if (p.blastRadius > 0) {
                this.shockwaves.push(new Shockwave(p.x, p.y, p.blastRadius, "#ff2e93", 20));
                for (let k = this.enemies.length - 1; k >= 0; k--) {
                  const eo = this.enemies[k];
                  if (eo !== e && Math.hypot((eo.x + eo.w / 2) - p.x, (eo.y + eo.h / 2) - p.y) <= p.blastRadius) {
                    this._damageEnemy(eo, k, Math.round(p.damage * 0.5), p.vx >= 0 ? 1 : -1, p.chill, false);
                  }
                }
              }
              if (!p.pierce) {
                consumed = true;
                break;
              }
            }
          }
          if (consumed) {
            this.projectiles.splice(i, 1);
            continue;
          }
        }

        const pgx = Math.floor(p.x / TILE_SIZE);
        const pgy = Math.floor(p.y / TILE_SIZE);

        if (p.type === "dynamite") {
          const hitSolid = (pgx >= 0 && pgx < this.world.width && pgy >= 0 && pgy < this.world.height)
            ? isTileSolid(this.world.getTile(pgx, pgy))
            : true;
          if (p.life <= 0 || hitSolid) {
            this.sound.play("boom");
            this.screenShake = Math.max(this.screenShake, 7.0);
            this.shockwaves.push(new Shockwave(p.x, p.y, 96, COLOR_HEAT, 22));
            for (let k = 0; k < 16; k++) {
              this.particles.push(new Particle(p.x, p.y, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, k % 2 === 0 ? COLOR_HEAT : COLOR_GOLD, 5, 24));
            }
            for (let dx = -1; dx <= 1; dx++) {
              for (let dy = -1; dy <= 1; dy++) {
                const tx = pgx + dx;
                const ty = pgy + dy;
                if (tx < 0 || tx >= this.world.width || ty < 0 || ty >= this.world.height) continue;
                const tileAt = this.world.getTile(tx, ty);
                if (![AIR, LAVA, INNER_CORE_METAL, CORE_CRYSTAL].includes(tileAt)) {
                  const drop = BLOCK_DATA[tileAt]?.drop;
                  if (drop) this.player.inv.addItem(drop, 1);
                  this.world.setTile(tx, ty, AIR);
                }
              }
            }
            for (let j = this.enemies.length - 1; j >= 0; j--) {
              const e = this.enemies[j];
              const d = Math.hypot((e.x + e.w / 2) - p.x, (e.y + e.h / 2) - p.y);
              if (d <= 96) {
                this._damageEnemy(e, j, 95, (e.x >= p.x ? 1 : -1), false, false);
              }
            }
            this.projectiles.splice(i, 1);
            continue;
          }
        } else if (
          pgx < 0 || pgx >= this.world.width || pgy < 0 || pgy >= this.world.height ||
          isTileSolid(this.world.getTile(pgx, pgy))
        ) {
          this.projectiles.splice(i, 1);
          continue;
        }

        if (p.life <= 0) this.projectiles.splice(i, 1);
      }

      for (const e of this.enemies) {
        e.update(this.world, this.player, this.projectiles, this.sound);

        const hitRadius = e.boss ? 34 : 24;
        const distToPlayer = Math.hypot((e.x + e.w / 2) - (this.player.x + this.player.w / 2), (e.y + e.h / 2) - (this.player.y + this.player.h / 2));
        if (distToPlayer < hitRadius) {
          if (!this.player.invulnTimer || this.player.invulnTimer <= 0) {
            const hDef = ITEM_DEFINITIONS[this.player.inv.armor.helmet]?.defense || 0;
            const cDef = ITEM_DEFINITIONS[this.player.inv.armor.chest]?.defense || 0;
            const bDef = ITEM_DEFINITIONS[this.player.inv.armor.boots]?.defense || 0;
            const def = hDef + cDef + bDef;
            const taken = Math.max(2, e.damage - def);
            this.player.hp -= taken;
            this.player.invulnTimer = 35;
            this.player.vy = -3.5;
            this.player.vx = (this.player.x > e.x ? 1 : -1) * 4;
            this.screenShake = Math.max(this.screenShake, 4.0);
            this.sound.play("hurt");
            this.floatTexts.push(new FloatingText(this.player.x, this.player.y - 12, `-${taken}`, COLOR_HP, 45));

            if (this.player.hp <= 0) {
              this.respawnPlayer();
            }
          }
        }
      }

      if (this.player.invulnTimer > 0) this.player.invulnTimer--;

      if (this.enemies.length < 4 && Math.random() < 0.009) {
        const spawnSide = Math.random() < 0.5 ? -240 : 240;
        const sx = Math.max(64, Math.min((this.world.width - 3) * TILE_SIZE, this.player.x + spawnSide));
        const stx = Math.floor(sx / TILE_SIZE);
        let sty = Math.floor(this.player.y / TILE_SIZE);

        let foundAir = false;
        for (let dy = -6; dy <= 6; dy++) {
          const cy = sty + dy;
          if (cy >= 2 && cy < this.world.height - 2 && !isTileSolid(this.world.getTile(stx, cy)) && isTileSolid(this.world.getTile(stx, cy + 1))) {
            sty = cy;
            foundAir = true;
            break;
          }
        }
        if (foundAir) {
          const pTier = PLANET_DATA[this.world.current_planet]?.tier || 0;
          const etype = (sty > LOWER_MANTLE_BOTTOM || pTier >= 8) ? "Core" : (sty > UPPER_MANTLE_BOTTOM || pTier >= 3) ? "Mantle" : "Crust";
          const hasBoss = this.enemies.some((en) => en.boss);
          const surfY = this.world.getSurfaceY(stx);
          const isDeep = sty > CRUST_BOTTOM || pTier >= 2;
          if (!hasBoss && isDeep && Math.random() < 0.14) {
            const bName = pTier > 0 ? `${PLANET_DATA[this.world.current_planet].name} Warden` : etype === "Core" ? "Core Sentinel" : "Strata Leviathan";
            this.enemies.push(new GuardianBoss(stx * TILE_SIZE, sty * TILE_SIZE - 46, etype, pTier, bName));
          } else if ((sty > surfY + 4 || pTier >= 1) && Math.random() < 0.35) {
            this.enemies.push(new WispEnemy(stx * TILE_SIZE, sty * TILE_SIZE - 26, etype, pTier));
          } else if ((etype !== "Crust" || pTier >= 2) && Math.random() < 0.4) {
            this.enemies.push(new SpitterEnemy(stx * TILE_SIZE, sty * TILE_SIZE - 30, etype, pTier));
          } else {
            this.enemies.push(new SlimeEnemy(stx * TILE_SIZE, sty * TILE_SIZE - 24, etype, pTier));
          }
        }
      }

      for (let i = this.slashEffects.length - 1; i >= 0; i--) {
        this.slashEffects[i].update();
        if (this.slashEffects[i].life <= 0) this.slashEffects.splice(i, 1);
      }
      for (let i = this.shockwaves.length - 1; i >= 0; i--) {
        this.shockwaves[i].update();
        if (this.shockwaves[i].life <= 0) this.shockwaves.splice(i, 1);
      }
      for (let i = this.radarPings.length - 1; i >= 0; i--) {
        this.radarPings[i].life--;
        if (this.radarPings[i].life <= 0) this.radarPings.splice(i, 1);
      }
      for (let i = this.particles.length - 1; i >= 0; i--) {
        this.particles[i].update();
        if (this.particles[i].life <= 0) this.particles.splice(i, 1);
      }
      for (let i = this.floatTexts.length - 1; i >= 0; i--) {
        this.floatTexts[i].update();
        if (this.floatTexts[i].life <= 0) this.floatTexts.splice(i, 1);
      }

      this.checkMissions();
    }
  }

  // ===========================================================================
  // COMPLETE SCI-FI GLASSMORPHISM DRAW PASS
  // ===========================================================================

  _drawControlsModal() {
    const px = SCREEN_WIDTH / 2 - 390;
    const py = 70;
    const pw = 780;
    const ph = 580;

    this._drawGlassPanel(px, py, pw, ph, COLOR_CYAN, 14, 52);

    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.font = "bold 20px system-ui, -apple-system, sans-serif";
    this.ctx.textAlign = "left";
    this.ctx.fillText("EXPEDITION CONTROLS & SURVIVAL GUIDE", px + 24, py + 34);

    const closeBtn = { x: SCREEN_WIDTH / 2 + 348, y: 80, w: 30, h: 30 };
    const closeHov = this._isHovered(closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h);
    this._drawButton(closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h, "✕", COLOR_HP, closeHov, false, 14);

    const col1X = px + 26;
    const col2X = px + 402;
    const colW = 352;

    this._drawGlassPanel(col1X, py + 68, colW, 224, "#3a4b68", 8, 28, false);
    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    this.ctx.fillText("MOVEMENT & COMBAT", col1X + 14, py + 86);

    const moveRows = [
      ["A / D or ← / →", "Move horizontally"],
      ["W / Space / ↑", "Jump & mid-air Double-Jump"],
      ["Shift / Q", "Kinetic Dash (uses Energy)"],
      ["Left Click (Hold)", "Mine blocks / Attack enemies"],
      ["Right Click", "Place block / Interact / Use item"],
      ["R-Click Warp", "Teleport using Warp Grapple"]
    ];
    let ry = py + 112;
    for (const [key, desc] of moveRows) {
      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(key, col1X + 14, ry);
      this.ctx.fillStyle = "#c8d4e8";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(desc, col1X + 146, ry);
      ry += 28;
    }

    this._drawGlassPanel(col2X, py + 68, colW, 224, "#3a4b68", 8, 28, false);
    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    this.ctx.fillText("SHORTCUTS & TOOLS", col2X + 14, py + 86);

    const toolRows = [
      ["1 - 0 / Scroll", "Select Hotbar Slot"],
      ["E / I", "Open Workshop & Fabrication"],
      ["F", "Quick-place Torch at cursor"],
      ["H", "Quick-use Health / Shield Flask"],
      ["M", "Toggle Tactical Minimap"],
      ["Esc / P", "Pause / Close active window"]
    ];
    ry = py + 112;
    for (const [key, desc] of toolRows) {
      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(key, col2X + 14, ry);
      this.ctx.fillStyle = "#c8d4e8";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(desc, col2X + 128, ry);
      ry += 28;
    }

    this._drawGlassPanel(col1X, py + 308, pw - 52, 196, "#3a4b68", 8, 28, false);
    this.ctx.fillStyle = COLOR_EXP;
    this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    this.ctx.fillText("PLANETARY SURVIVAL BRIEFING", col1X + 14, py + 326);

    const tips = [
      "• MISSIONS: Follow the active Objective Card on your top-left HUD for XP & gear rewards.",
      "• STATIONS: Stand near a placed Workbench, Stone Furnace, Assembler, Launchpad, or Collider to unlock recipes.",
      "• RADIANT & CAVE DEPTH: Craft and drop Torches (F) when descending — surface sky dims past crust strata.",
      "• CHECKPOINTS & LOOT: Right-click a Holo-Terminal to set a respawn beacon; right-click gold chests for loot.",
      "• OFF-WORLD FLIGHTS: Place an Aerospace Launchpad and right-click it to open the Tier 1–15 Star Map."
    ];
    let ty = py + 354;
    for (const tip of tips) {
      this.ctx.fillStyle = "#d5dfef";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(tip, col1X + 14, ty);
      ty += 29;
    }

    const backBtn = { x: SCREEN_WIDTH / 2 - 90, y: 590, w: 180, h: 42 };
    const backHov = this._isHovered(backBtn.x, backBtn.y, backBtn.w, backBtn.h);
    this._drawButton(backBtn.x, backBtn.y, backBtn.w, backBtn.h, "BACK", COLOR_CYAN, backHov, false, 14);
    return closeHov || backHov;
  }

  draw() {
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.ctx.textBaseline = "alphabetic";
    let cursor = (this.state === "PLAYING") ? "crosshair" : "default";

    this.ctx.fillStyle = COLOR_BG_DARK;
    this.ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

    // 1. Menu State
    if (this.state === "MENU") {
      this._drawMenuBackdrop();
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 330, 105, 660, 310, COLOR_GOLD, 16, 56);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 32px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText("ASTROSTRATA: REIGNITION", SCREEN_WIDTH / 2, 146);

      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "14px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("Stratum Geology  ·  Planetary Dynamos  ·  Interplanetary Aerospace", SCREEN_WIDTH / 2, 204);

      this.ctx.fillStyle = "#9fb0cb";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("Mine strata, forge tech, conquer 15 planetary tiers, and ignite the Planetary Dynamo.", SCREEN_WIDTH / 2, 232);

      const bEnter = { x: SCREEN_WIDTH / 2 - 175, y: 270, w: 350, h: 50 };
      const bCtrl = { x: SCREEN_WIDTH / 2 - 175, y: 334, w: 170, h: 42 };
      const bAudio = { x: SCREEN_WIDTH / 2 + 5, y: 334, w: 170, h: 42 };

      const hEnter = this._isHovered(bEnter.x, bEnter.y, bEnter.w, bEnter.h);
      const hCtrl = this._isHovered(bCtrl.x, bCtrl.y, bCtrl.w, bCtrl.h);
      const hAudio = this._isHovered(bAudio.x, bAudio.y, bAudio.w, bAudio.h);
      if (hEnter || hCtrl || hAudio) cursor = "pointer";

      this._drawButton(bEnter.x, bEnter.y, bEnter.w, bEnter.h, "ENTER EXPEDITION / SECTORS", COLOR_GOLD, hEnter, false, 15);
      this._drawButton(bCtrl.x, bCtrl.y, bCtrl.w, bCtrl.h, "CONTROLS & GUIDE", COLOR_CYAN, hCtrl, false, 12);
      this._drawButton(bAudio.x, bAudio.y, bAudio.w, bAudio.h, `AUDIO: ${this.sound.muted ? "MUTED" : "ON"}`, this.sound.muted ? COLOR_HP : COLOR_EXP, hAudio, false, 12);

      this.ctx.fillStyle = "#6c7a96";
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "left";
      this.ctx.fillText(VERSION_STRING, 24, SCREEN_HEIGHT - 22);

      this.ctx.textAlign = "right";
      this.ctx.fillStyle = "#7e8da8";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("WASD Move · Space Double-Jump · Shift Dash · F Torch · E Workshop", SCREEN_WIDTH - 24, SCREEN_HEIGHT - 22);
      this.ctx.textAlign = "left";

      this.canvas.style.cursor = cursor;
      return;
    }

    // 1b. Controls State when accessed from Menu (before player exists)
    if (this.state === "CONTROLS" && !this.player) {
      this._drawMenuBackdrop();
      if (this._drawControlsModal()) cursor = "pointer";
      this.canvas.style.cursor = cursor;
      return;
    }

    // 2. World Select State
    if (this.state === "WORLD_SELECT") {
      this._drawMenuBackdrop();
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 365, 22, 730, SCREEN_HEIGHT - 44, COLOR_CYAN, 14, 58);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText("EXPEDITION SECTOR ARCHIVE", SCREEN_WIDTH / 2, 60);

      if (this.worldsList.length > 5) {
        const maxWScroll = Math.max(0, this.worldsList.length - 5);
        const upRect = { x: SCREEN_WIDTH / 2 + 286, y: 40, w: 32, h: 30 };
        const dnRect = { x: SCREEN_WIDTH / 2 + 324, y: 40, w: 32, h: 30 };
        const upHov = this.worldScrollOffset > 0 && this._isHovered(upRect.x, upRect.y, upRect.w, upRect.h);
        const dnHov = this.worldScrollOffset < maxWScroll && this._isHovered(dnRect.x, dnRect.y, dnRect.w, dnRect.h);
        if (upHov || dnHov) cursor = "pointer";
        this._drawButton(upRect.x, upRect.y, upRect.w, upRect.h, "▲", COLOR_CYAN, upHov, this.worldScrollOffset <= 0, 12);
        this._drawButton(dnRect.x, dnRect.y, dnRect.w, dnRect.h, "▼", COLOR_CYAN, dnHov, this.worldScrollOffset >= maxWScroll, 12);
      }

      if (this.worldsList.length === 0) {
        this.ctx.fillStyle = "#95a3bd";
        this.ctx.font = "16px system-ui, -apple-system, sans-serif";
        this.ctx.fillText("No sectors established yet.", SCREEN_WIDTH / 2, 270);
        this.ctx.fillStyle = COLOR_CYAN;
        this.ctx.font = "13px system-ui, -apple-system, sans-serif";
        this.ctx.fillText("Click 'CREATE SECTOR' or 'ENTER SECTOR' below to launch a new world.", SCREEN_WIDTH / 2, 300);
      } else {
        const visibleCount = Math.min(5, Math.max(0, this.worldsList.length - this.worldScrollOffset));
        for (let idx = 0; idx < visibleCount; idx++) {
          const realIdx = this.worldScrollOffset + idx;
          const w = this.worldsList[realIdx];
          const cardX = SCREEN_WIDTH / 2 - 340;
          const cardY = 104 + idx * 96;
          const isSelected = (realIdx === this.selectedWorldIdx);
          const cardHov = this._isHovered(cardX, cardY, 680, 82);
          if (cardHov) cursor = "pointer";

          this._drawGlassPanel(cardX, cardY, 680, 82, isSelected ? COLOR_GOLD : cardHov ? COLOR_CYAN : "#3b4966", 8, 0, false);

          const pMeta = PLANET_DATA[w.planet] || PLANET_DATA["Earth"];
          const orbColor = BLOCK_DATA[pMeta.surface_block]?.color || pMeta.sky_color || COLOR_CYAN;
          this.ctx.fillStyle = orbColor;
          this.ctx.beginPath();
          this.ctx.arc(cardX + 34, cardY + 41, 16, 0, Math.PI * 2);
          this.ctx.fill();
          this.ctx.strokeStyle = isSelected ? COLOR_GOLD : "rgba(255,255,255,0.28)";
          this.ctx.lineWidth = 2;
          this.ctx.stroke();

          this.ctx.fillStyle = isSelected ? COLOR_GOLD : COLOR_WHITE;
          this.ctx.font = "bold 16px system-ui, -apple-system, sans-serif";
          this.ctx.textAlign = "left";
          this.ctx.fillText(w.name, cardX + 66, cardY + 30);

          this.ctx.fillStyle = COLOR_CYAN;
          this.ctx.font = "12px system-ui, -apple-system, sans-serif";
          this.ctx.fillText(`Class: ${w.pClass}  ·  Planet: ${pMeta.name || w.planet}  ·  Saved: ${w.savedAt}`, cardX + 66, cardY + 52);

          if (w.level) {
            this.ctx.fillStyle = COLOR_EXP;
            this.ctx.textAlign = "right";
            this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
            this.ctx.fillText(`LVL ${w.level}`, cardX + 550, cardY + 46);
          }

          const playBtn = { x: cardX + 566, y: cardY + 21, w: 94, h: 40 };
          const playHov = this._isHovered(playBtn.x, playBtn.y, playBtn.w, playBtn.h);
          this._drawButton(playBtn.x, playBtn.y, playBtn.w, playBtn.h, "PLAY", isSelected ? COLOR_GOLD : COLOR_CYAN, playHov, false, 13);
        }
      }

      this.ctx.fillStyle = "#8a99b5";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText("Click a card to select · Click PLAY or double-click a sector to deploy", SCREEN_WIDTH / 2, 606);

      const hasWorlds = this.worldsList.length > 0;
      const buttons = [
        { label: "ENTER SECTOR", x: SCREEN_WIDTH / 2 - 340, w: 162, disabled: false, color: COLOR_GOLD },
        { label: "CREATE SECTOR", x: SCREEN_WIDTH / 2 - 168, w: 162, disabled: false, color: COLOR_CYAN },
        { label: this.deleteConfirmPending ? "CONFIRM DELETE?" : "DELETE", x: SCREEN_WIDTH / 2 + 4, w: 162, disabled: !hasWorlds, color: COLOR_HP },
        { label: "MAIN MENU", x: SCREEN_WIDTH / 2 + 176, w: 164, disabled: false, color: "#9eb0cc" }
      ];

      for (const btn of buttons) {
        const hov = !btn.disabled && this._isHovered(btn.x, 626, btn.w, 44);
        if (hov) cursor = "pointer";
        this._drawButton(btn.x, 626, btn.w, 44, btn.label, btn.color, hov, btn.disabled, 12);
      }
      this.ctx.textAlign = "left";
      this.canvas.style.cursor = cursor;
      return;
    }

    // 3. Create World State
    if (this.state === "CREATE_WORLD") {
      this._drawMenuBackdrop();
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 360, 28, 720, 580, COLOR_GOLD, 14, 54);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText("INITIALIZE SECTOR PROFILE", SCREEN_WIDTH / 2, 62);

      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("SECTOR DESIGNATION", SCREEN_WIDTH / 2, 114);

      const nameBox = { x: SCREEN_WIDTH / 2 - 210, y: 128, w: 420, h: 46 };
      const nameHov = this._isHovered(nameBox.x, nameBox.y, nameBox.w, nameBox.h);
      if (nameHov) cursor = "text";
      this._drawGlassPanel(nameBox.x, nameBox.y, nameBox.w, nameBox.h, this.nameInputActive ? COLOR_GOLD : nameHov ? COLOR_CYAN : "#44506c", 6, 0, false);

      const blink = this.nameInputActive && (Math.floor(this.uiTick / 25) % 2 === 0);
      this.ctx.fillStyle = COLOR_WHITE;
      this.ctx.font = "bold 16px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(this.inputWorldName + (blink ? "|" : ""), SCREEN_WIDTH / 2, 157);

      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("CHOOSE SPECIALIST CLASS", SCREEN_WIDTH / 2, 198);

      const clist = Object.keys(CLASSES);
      for (let i = 0; i < clist.length; i++) {
        const cname = clist[i];
        const cstats = CLASSES[cname];
        const cardX = SCREEN_WIDTH / 2 - 325 + i * 166;
        const cardY = 214;
        const cardW = 152;
        const cardH = 256;
        const isSel = (this.selectedCreateClass === cname);
        const cardHov = this._isHovered(cardX, cardY, cardW, cardH);
        if (cardHov) cursor = "pointer";

        this._drawGlassPanel(cardX, cardY, cardW, cardH, isSel ? COLOR_GOLD : cardHov ? COLOR_CYAN : "#3b4760", 8, 38, false);

        this.ctx.fillStyle = cstats.color;
        this.ctx.font = "bold 15px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText(cname, cardX + cardW / 2, cardY + 25);

        this.drawItemIcon(this.ctx, cstats.weapon, cardX + cardW / 2 - 16, cardY + 46, 32, 32);

        this.ctx.fillStyle = COLOR_WHITE;
        this.ctx.font = "12px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`HP: ${cstats.hp}   DMG: ${cstats.dmg}`, cardX + cardW / 2, cardY + 100);
        this.ctx.fillText(`SPD: ${cstats.speed}   MINE: ${cstats.mine_speed}x`, cardX + cardW / 2, cardY + 120);

        this.ctx.fillStyle = COLOR_GOLD;
        this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(cstats.weapon, cardX + cardW / 2, cardY + 148);

        this.ctx.fillStyle = "#aebbd1";
        const perkLines = this._wrapText(cstats.perk || "", cardW - 18, "11px system-ui, -apple-system, sans-serif");
        this.ctx.font = "11px system-ui, -apple-system, sans-serif";
        let py = cardY + 174;
        for (const pl of perkLines.slice(0, 3)) {
          this.ctx.fillText(pl, cardX + cardW / 2, py);
          py += 16;
        }

        if (isSel) {
          this.ctx.fillStyle = COLOR_GOLD;
          this.ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
          this.ctx.fillText("★ SELECTED", cardX + cardW / 2, cardY + cardH - 12);
        }
      }

      const bLaunch = { x: SCREEN_WIDTH / 2 - 220, y: 526, w: 215, h: 52 };
      const bCancel = { x: SCREEN_WIDTH / 2 + 5, y: 526, w: 215, h: 52 };
      const hLaunch = this._isHovered(bLaunch.x, bLaunch.y, bLaunch.w, bLaunch.h);
      const hCancel = this._isHovered(bCancel.x, bCancel.y, bCancel.w, bCancel.h);
      if (hLaunch || hCancel) cursor = "pointer";

      this._drawButton(bLaunch.x, bLaunch.y, bLaunch.w, bLaunch.h, "LAUNCH SECTOR", COLOR_GOLD, hLaunch, false, 15);
      this._drawButton(bCancel.x, bCancel.y, bCancel.w, bCancel.h, "CANCEL", "#9eb0cc", hCancel, false, 14);
      this.ctx.textAlign = "left";
      this.canvas.style.cursor = cursor;
      return;
    }

    if (!this.player) {
      this.canvas.style.cursor = cursor;
      return;
    }

    // 4. World & Entity Render Pass
    const shakeX = this.screenShake > 0.1 ? (Math.random() - 0.5) * this.screenShake * 1.8 : 0;
    const shakeY = this.screenShake > 0.1 ? (Math.random() - 0.5) * this.screenShake * 1.8 : 0;
    const renderCamX = this.camX + shakeX;
    const renderCamY = this.camY + shakeY;

    this._drawWorldBackground();

    const minTx = Math.max(0, Math.floor(renderCamX / TILE_SIZE));
    const maxTx = Math.min(this.world.width, Math.ceil((renderCamX + SCREEN_WIDTH) / TILE_SIZE) + 1);
    const minTy = Math.max(0, Math.floor(renderCamY / TILE_SIZE));
    const maxTy = Math.min(this.world.height, Math.ceil((renderCamY + SCREEN_HEIGHT) / TILE_SIZE) + 1);

    for (let x = minTx; x < maxTx; x++) {
      const ceilingY = this.world.getSurfaceY(x);
      for (let y = minTy; y < maxTy; y++) {
        const dx = Math.floor(x * TILE_SIZE - renderCamX);
        const dy = Math.floor(y * TILE_SIZE - renderCamY);
        const t = this.world.getTile(x, y);

        if (t === AIR) {
          if (ceilingY !== -1 && y > ceilingY) {
            this.ctx.fillStyle = "#0d111a";
            this.ctx.fillRect(dx, dy, TILE_SIZE, TILE_SIZE);
          }
        } else {
          this.atlas.draw(this.ctx, "b_" + t, dx, dy, TILE_SIZE, TILE_SIZE);

          const dmg = this.world.damage_map.get(`${x},${y}`);
          if (dmg && BLOCK_DATA[t]) {
            const stage = Math.min(9, Math.floor((dmg / BLOCK_DATA[t].hardness) * 10));
            this.atlas.draw(this.ctx, "crack_" + stage, dx, dy, TILE_SIZE, TILE_SIZE);
          }
        }
      }
    }

    for (const e of this.enemies) e.draw(this.ctx, renderCamX, renderCamY);
    this.player.draw(this.ctx, renderCamX, renderCamY, this.atlas);
    for (const p of this.projectiles) p.draw(this.ctx, renderCamX, renderCamY);
    for (const pt of this.particles) pt.draw(this.ctx, renderCamX, renderCamY);

    this.lighting.render(this.ctx, this.player, this.world, renderCamX, renderCamY, this.projectiles);

    // Post-lighting combat & telemetry effects (remain vivid in dark caves)
    for (const sl of this.slashEffects) sl.draw(this.ctx, renderCamX, renderCamY);
    for (const sw of this.shockwaves) sw.draw(this.ctx, renderCamX, renderCamY);
    if (this.radarPings.length > 0) {
      this.ctx.save();
      this.ctx.translate(this.camX - renderCamX, this.camY - renderCamY);
      this._drawRadarPings();
      this.ctx.restore();
    }
    for (const ft of this.floatTexts) ft.draw(this.ctx, renderCamX, renderCamY);

    // 5. Smart Aim Reticle & Geological HUD
    const aim = this.getAimTarget();
    if (aim && this.state === "PLAYING") {
      const maxReach = (this.player.inv.countItem("Magnetosphere Ring") > 0) ? 245 : 180;
      const pDist = Math.hypot(
        (aim.tx * TILE_SIZE + 16) - (this.player.x + this.player.w / 2),
        (aim.ty * TILE_SIZE + 16) - (this.player.y + this.player.h / 2)
      );
      const inReach = pDist <= maxReach;
      const rDx = Math.floor(aim.tx * TILE_SIZE - renderCamX);
      const rDy = Math.floor(aim.ty * TILE_SIZE - renderCamY);

      const sel = this.player.inv.getSelected();
      const idata = sel ? (ITEM_DEFINITIONS[sel.item] || {}) : {};

      if (inReach && idata.aoe) {
        this.ctx.strokeStyle = "rgba(90, 220, 255, 0.55)";
        this.ctx.lineWidth = 1.5;
        this.ctx.strokeRect(
          rDx - idata.aoe * TILE_SIZE,
          rDy - idata.aoe * TILE_SIZE,
          (idata.aoe * 2 + 1) * TILE_SIZE,
          (idata.aoe * 2 + 1) * TILE_SIZE
        );
      }

      this.ctx.strokeStyle = inReach ? COLOR_GOLD : "rgba(235, 60, 60, 0.65)";
      this.ctx.lineWidth = 2;
      this.ctx.strokeRect(rDx, rDy, TILE_SIZE, TILE_SIZE);

      const targetTile = this.world.getTile(aim.tx, aim.ty);
      const dmg = this.world.damage_map.get(`${aim.tx},${aim.ty}`);

      if (dmg && BLOCK_DATA[targetTile]) {
        const pct = Math.min(1.0, dmg / BLOCK_DATA[targetTile].hardness);
        this.ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
        this.ctx.fillRect(rDx, rDy - 8, 32, 5);
        this.ctx.fillStyle = COLOR_GOLD;
        this.ctx.fillRect(rDx, rDy - 8, Math.floor(32 * pct), 5);
      }

      if (targetTile !== AIR && BLOCK_DATA[targetTile]) {
        const bdata = BLOCK_DATA[targetTile];
        const hx = 990;
        const hy = this.showMinimap ? 172 : 52;
        this._drawGlassPanel(hx, hy, 276, 96, COLOR_GOLD, 8, 28, false);

        this.drawItemIcon(this.ctx, targetTile, hx + 8, hy + 4, 20, 20);

        this.ctx.fillStyle = COLOR_GOLD;
        this.ctx.textAlign = "left";
        this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(bdata.name, hx + 34, hy + 19);

        const evalInfo = evaluateMiningInteraction(this.player, targetTile);
        this.ctx.fillStyle = evalInfo.canDrop ? COLOR_EXP : COLOR_HP;
        this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`Mohs ${bdata.mohs}  ·  ${evalInfo.msg}`, hx + 12, hy + 44);

        this.ctx.fillStyle = COLOR_CYAN;
        this.ctx.font = "11px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`Req: ${bdata.req_tool} (${TIER_NAMES[bdata.req_tier]})`, hx + 12, hy + 62);

        const curDmg = dmg || 0.0;
        const pct = Math.min(1.0, curDmg / bdata.hardness);
        this._drawSegmentedBar(
          hx + 12,
          hy + 71,
          252,
          15,
          pct,
          "#ffe259",
          "#ffa751",
          8,
          `${Math.floor(pct * 100)}% (${curDmg.toFixed(1)}s / ${bdata.hardness}s)`
        );
      }
    }

    // 6. Top Telemetry, Vitals, Mission Tracker & Desktop Toolbar
    const pTx = Math.floor((this.player.x + this.player.w / 2) / TILE_SIZE);
    const pTy = Math.floor(this.player.y / TILE_SIZE);
    const layer = World.getLayerInfo(pTy, pTx, this.world);
    this._drawGlassPanel(SCREEN_WIDTH / 2 - 155, 12, 310, 68, COLOR_CYAN, 10, 24);

    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.textAlign = "center";
    this.ctx.font = "bold 13px system-ui, -apple-system, sans-serif";
    this.ctx.fillText(`${this.world.current_planet.toUpperCase()} — ${layer.name.toUpperCase()}`, SCREEN_WIDTH / 2, 29);

    this.ctx.fillStyle = COLOR_WHITE;
    this.ctx.font = "11px system-ui, -apple-system, sans-serif";
    this.ctx.fillText(`Depth: ${layer.depth} m   |   ${layer.pressure}`, SCREEN_WIDTH / 2, 50);

    this.ctx.fillStyle = COLOR_CYAN;
    this.ctx.fillText(`Thermal: ${layer.temp}`, SCREEN_WIDTH / 2, 68);
    this.ctx.textAlign = "left";

    // Top-left Vitals Card
    this._drawGlassPanel(14, 12, 294, 86, "#3b4b68", 8, 0, false);

    this._drawSegmentedBar(
      24,
      20,
      185,
      18,
      this.player.hp / this.player.max_hp,
      "#ff4b4b",
      "#b81428",
      10,
      `HP ${Math.max(0, Math.floor(this.player.hp))} / ${this.player.max_hp}`
    );

    this._drawSegmentedBar(
      24,
      43,
      185,
      12,
      this.player.energy / this.player.max_energy,
      "#38c9ff",
      "#1565c0",
      8,
      `ENG ${Math.floor(this.player.energy)} / ${this.player.max_energy}`
    );

    this._drawSegmentedBar(
      24,
      60,
      185,
      14,
      this.player.xp / this.player.xp_next,
      "#80ff72",
      "#28a845",
      10,
      `XP ${this.player.xp} / ${this.player.xp_next}`
    );

    const totalDef =
      (ITEM_DEFINITIONS[this.player.inv.armor.helmet]?.defense || 0) +
      (ITEM_DEFINITIONS[this.player.inv.armor.chest]?.defense || 0) +
      (ITEM_DEFINITIONS[this.player.inv.armor.boots]?.defense || 0);

    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
    this.ctx.fillText(`LVL ${this.player.level}`, 218, 32);
    this.ctx.fillStyle = COLOR_CYAN;
    this.ctx.font = "11px system-ui, -apple-system, sans-serif";
    this.ctx.fillText(this.player.pClass, 218, 48);
    this.ctx.fillStyle = "#b8c6db";
    this.ctx.fillText(`DEF +${totalDef}`, 218, 64);

    if (this.mineStreak >= 3) {
      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`STREAK x${this.mineStreak}`, 218, 82);
    }

    // Active Buff & Environmental Hazard Pills
    let leftHudY = 104;
    if (this.player.speedBuffTimer > 0) {
      this._drawGlassPanel(14, leftHudY, 294, 22, COLOR_EXP, 4, 0, false);
      this.ctx.fillStyle = COLOR_EXP;
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`HYPER-SPEED +50%  (${Math.ceil(this.player.speedBuffTimer / 60)}s)`, 24, leftHudY + 15);
      leftHudY += 26;
    }

    const activeHazard = this.getActiveHazardStatus();
    if (activeHazard) {
      const hazCol = activeHazard.safe ? COLOR_EXP : COLOR_HP;
      this._drawGlassPanel(14, leftHudY, 294, 22, hazCol, 4, 0, false);
      this.ctx.fillStyle = hazCol;
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`${activeHazard.safe ? "SAFE" : "HAZARD"}: ${activeHazard.label}`, 24, leftHudY + 15);
      leftHudY += 26;
    }

    // Active Mission Objective Card
    const activeMission = MISSIONS.find(m => !this.completedMissions.includes(m.id));
    this._drawGlassPanel(14, leftHudY, 294, 62, activeMission ? COLOR_CYAN : COLOR_GOLD, 8, 0, false);
    this.ctx.fillStyle = COLOR_GOLD;
    this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
    const doneCount = this.completedMissions.length;
    if (activeMission) {
      this.ctx.fillText(`OBJECTIVE ${doneCount + 1}/${MISSIONS.length}: ${activeMission.title.toUpperCase()}`, 24, leftHudY + 18);
      this.ctx.fillStyle = COLOR_WHITE;
      this.ctx.font = "11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(activeMission.desc, 24, leftHudY + 35);
      this.ctx.fillStyle = COLOR_EXP;
      this.ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`Reward: ${activeMission.rewardText}`, 24, leftHudY + 52);
    } else {
      this.ctx.fillText(`ALL ${MISSIONS.length} OBJECTIVES COMPLETE`, 24, leftHudY + 20);
      this.ctx.fillStyle = COLOR_EXP;
      this.ctx.font = "11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("Continue exploring the cosmos & building!", 24, leftHudY + 42);
    }

    // Dynamic Center Stacked Banners (Victory, Boss HP, Mission Toast, Save Toast)
    let centerBannerY = 86;
    if (this.gameWon) {
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 190, centerBannerY, 380, 26, COLOR_GOLD, 6, 0, false);
      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.textAlign = "center";
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("★ PLANETARY DYNAMO IGNITED — VICTORY! ★", SCREEN_WIDTH / 2, centerBannerY + 17);
      this.ctx.textAlign = "left";
      centerBannerY += 32;
    }

    const activeBoss = this.enemies.find(e => e.boss);
    if (activeBoss) {
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 180, centerBannerY, 360, 34, COLOR_HP, 6, 0, false);
      this.ctx.fillStyle = COLOR_WHITE;
      this.ctx.textAlign = "center";
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`STRATA GUARDIAN BOSS`, SCREEN_WIDTH / 2, centerBannerY + 13);
      this.ctx.textAlign = "left";
      this._drawSegmentedBar(
        SCREEN_WIDTH / 2 - 166,
        centerBannerY + 18,
        332,
        11,
        Math.max(0, activeBoss.hp) / activeBoss.max_hp,
        "#ff4b4b",
        "#990f22",
        10,
        `${Math.max(0, Math.floor(activeBoss.hp))} / ${activeBoss.max_hp}`
      );
      centerBannerY += 40;
    }

    if (this.missionToastTimer > 0) {
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 180, centerBannerY, 360, 38, COLOR_EXP, 6, 0, false);
      this.ctx.fillStyle = COLOR_EXP;
      this.ctx.textAlign = "center";
      this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`OBJECTIVE COMPLETE: ${this.missionToastTitle}`, SCREEN_WIDTH / 2, centerBannerY + 16);
      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`Granted: ${this.missionToastReward}`, SCREEN_WIDTH / 2, centerBannerY + 31);
      this.ctx.textAlign = "left";
      centerBannerY += 44;
    }

    if (this.saveToastTimer > 0) {
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 105, centerBannerY, 210, 24, COLOR_CYAN, 5, 0, false);
      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.textAlign = "center";
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.fillText("✓ SECTOR CHECKPOINT SAVED", SCREEN_WIDTH / 2, centerBannerY + 16);
      this.ctx.textAlign = "left";
    }

    // Top-Right Desktop Toolbar & Minimap
    if (!this.isTouchDevice) {
      const tbBtns = [
        { x: 954, y: 12, w: 80, h: 32, label: "CRAFT [E]", col: COLOR_GOLD },
        { x: 1040, y: 12, w: 82, h: 32, label: "HEAL [H]", col: COLOR_EXP },
        { x: 1128, y: 12, w: 66, h: 32, label: "MAP [M]", col: this.showMinimap ? COLOR_CYAN : "#8a99b5" },
        { x: 1200, y: 12, w: 30, h: 32, label: "?", col: COLOR_CYAN },
        { x: 1236, y: 12, w: 30, h: 32, label: this.sound.muted ? "✕♪" : "♪", col: this.sound.muted ? COLOR_HP : COLOR_GOLD }
      ];
      for (const tb of tbBtns) {
        const hov = this.state === "PLAYING" && this._isHovered(tb.x, tb.y, tb.w, tb.h);
        if (hov) cursor = "pointer";
        this._drawButton(tb.x, tb.y, tb.w, tb.h, tb.label, tb.col, hov, false, 11);
      }
    }

    if (this.showMinimap) {
      this._drawMinimap();
    }

    // 7. Hotbar & Touch Controls (Playing State)
    if (this.state === "PLAYING") {
      this._drawGlassPanel(SCREEN_WIDTH / 2 - 248, SCREEN_HEIGHT - 68, 496, 56, "#3d4c68", 8, 0, false);

      for (let i = 0; i < 10; i++) {
        const bx = SCREEN_WIDTH / 2 - 240 + i * 48;
        const by = SCREEN_HEIGHT - 62;
        const slot = this.player.inv.slots[i];
        const isSel = (i === this.player.inv.selectedHotbar);
        const isHov = this._isHovered(bx, by, 44, 44);
        if (isHov) cursor = "pointer";
        this._drawRaritySlot(bx, by, 44, 44, slot, isSel, `${(i + 1) % 10}`, isHov);
      }

      const activeSlot = this.player.inv.getSelected();
      if (activeSlot) {
        const activeName = BLOCK_DATA[activeSlot.item]?.name || String(activeSlot.item);
        const rarity = this._getItemRarity(activeSlot.item);
        this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillStyle = rarity.border === "#52607a" ? COLOR_WHITE : rarity.border;
        this.ctx.fillText(activeName, SCREEN_WIDTH / 2, SCREEN_HEIGHT - 76);
        this.ctx.textAlign = "left";
      }

      if (!this.isTouchDevice) {
        this.ctx.fillStyle = "rgba(8, 12, 22, 0.72)";
        this.ctx.fillRect(10, SCREEN_HEIGHT - 27, 256, 19);
        this.ctx.fillStyle = "rgba(210, 224, 244, 0.85)";
        this.ctx.font = "10px system-ui, -apple-system, sans-serif";
        this.ctx.fillText("[F] Torch · [Shift] Dash · [E] Craft · [Esc] Pause", 16, SCREEN_HEIGHT - 14);
      }

      if (this.isTouchDevice) {
        this.ctx.save();
        for (const [key, btn] of Object.entries(TOUCH_CONTROLS)) {
          let isActive = false;
          for (const [tid, touch] of this.activeTouches) {
            if (touch.type === btn.id) { isActive = true; break; }
          }

          this._drawGlassPanel(
            btn.x,
            btn.y,
            btn.w,
            btn.h,
            isActive ? COLOR_GOLD : "rgba(90, 220, 255, 0.6)",
            8,
            0,
            false
          );

          let displayLabel = btn.label;
          if (btn.id === "place") {
            const sel = this.player ? this.player.inv.getSelected() : null;
            const idata = sel ? ITEM_DEFINITIONS[sel.item] : null;
            if (idata && (idata.type === "weapon" || idata.type === "ranged" || idata.type === "magic")) {
              displayLabel = "ATK";
            }
          }

          this.ctx.fillStyle = isActive ? COLOR_GOLD : COLOR_WHITE;
          this.ctx.font = (displayLabel.length > 3)
            ? "bold 13px system-ui, -apple-system, sans-serif"
            : "bold 17px system-ui, -apple-system, sans-serif";
          this.ctx.textAlign = "center";
          this.ctx.textBaseline = "middle";
          this.ctx.fillText(displayLabel, btn.x + btn.w / 2, btn.y + btn.h / 2);
        }
        this.ctx.restore();
      }
    }


    // 8. Workshop & Inventory Modal
    if (this.state === "INVENTORY") {
      this.ctx.fillStyle = "rgba(4, 7, 14, 0.68)";
      this.ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

      this._drawGlassPanel(INV_UI_X, INV_UI_Y, INV_UI_W, INV_UI_H, COLOR_GOLD, 14, 48);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 18px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "left";
      this.ctx.fillText("WORKSHOP & FABRICATION", INV_UI_X + 22, INV_UI_Y + 31);

      // Station Status Pills
      const stations = [
        { id: "hand", label: "HAND" },
        { id: "workbench", label: "BENCH" },
        { id: "furnace", label: "FORGE" },
        { id: "assembler", label: "ASSEM" },
        { id: "launchpad", label: "PAD" },
        { id: "particle_collider", label: "COLLID" }
      ];
      for (let idx = 0; idx < stations.length; idx++) {
        const st = stations[idx];
        const sx = INV_UI_X + 388 + idx * 66;
        const sy = INV_UI_Y + 12;
        const ok = this.checkStationOk(st.id);
        const col = ok ? (st.id === "hand" ? COLOR_CYAN : COLOR_EXP) : "#3c485e";
        this._drawGlassPanel(sx, sy, 62, 24, col, 4, 0, false);
        this.ctx.fillStyle = ok ? col : "#65718a";
        this.ctx.font = "bold 10px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText(st.label, sx + 31, sy + 16);
      }
      this.ctx.textAlign = "left";

      const invCloseBtn = { x: INV_UI_X + 798, y: INV_UI_Y + 10, w: 30, h: 30 };
      const closeHov = this._isHovered(invCloseBtn.x, invCloseBtn.y, invCloseBtn.w, invCloseBtn.h);
      if (closeHov) cursor = "pointer";
      this._drawButton(invCloseBtn.x, invCloseBtn.y, invCloseBtn.w, invCloseBtn.h, "✕", COLOR_HP, closeHov, false, 14);

      // Armor Slots + Stats Readout
      const armorSlots = ["helmet", "chest", "boots"];
      for (const aslot of armorSlots) {
        const arec = getArmorRect(aslot);
        const aItem = this.player.inv.armor[aslot];
        const aHov = this._isHovered(arec.x, arec.y, arec.w, arec.h);
        if (aHov) cursor = "pointer";
        this._drawRaritySlot(arec.x, arec.y, arec.w, arec.h, aItem ? { item: aItem, count: 1 } : null, false, "", aHov);

        if (!aItem) {
          this.ctx.fillStyle = "#697791";
          this.ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
          this.ctx.textAlign = "center";
          this.ctx.fillText(aslot.toUpperCase(), arec.x + arec.w / 2, arec.y + arec.h / 2 + 3);
          this.ctx.textAlign = "left";
        }
      }

      // Compact Character Telemetry Box between Armor and Inventory Grid
      this._drawGlassPanel(INV_UI_X + 72, INV_UI_Y + 72, 74, 156, "#3a4864", 6, 0, false);
      const selWep = this.player.inv.getSelected();
      const wepDmg = (selWep && ITEM_DEFINITIONS[selWep.item]?.dmg) ? ITEM_DEFINITIONS[selWep.item].dmg : 0;
      const statRows = [
        ["LVL", `${this.player.level}`, COLOR_GOLD],
        ["ATK", `${Math.floor(this.player.base_damage + wepDmg)}`, COLOR_WHITE],
        ["DEF", `+${totalDef}`, COLOR_CYAN],
        ["MINE", `${this.player.mine_mult.toFixed(1)}x`, COLOR_EXP]
      ];
      let sy = INV_UI_Y + 92;
      for (const [k, v, c] of statRows) {
        this.ctx.fillStyle = "#8a99b5";
        this.ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(k, INV_UI_X + 80, sy);
        this.ctx.fillStyle = c;
        this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(v, INV_UI_X + 80, sy + 14);
        sy += 36;
      }

      // 30 Inventory Slots
      let hoveredSlotIdx = null;
      for (let i = 0; i < 30; i++) {
        const srec = getSlotRect(i);
        const isSelected = (this.selectedInvSlot === i);
        const slot = this.player.inv.slots[i];
        const hk = (i < 10) ? `${(i + 1) % 10}` : "";
        const isHov = this._isHovered(srec.x, srec.y, srec.w, srec.h);
        if (isHov) {
          hoveredSlotIdx = i;
          if (slot || this.selectedInvSlot !== null) cursor = "pointer";
        }
        this._drawRaritySlot(srec.x, srec.y, srec.w, srec.h, slot, isSelected, hk, isHov);
      }

      // Right Item Inspector Card
      const cardX = INV_UI_X + 648;
      const cardY = INV_UI_Y + 60;
      const cardW = 172;
      const cardH = 170;

      const inspectedIdx = (this.selectedInvSlot !== null) ? this.selectedInvSlot : hoveredSlotIdx;
      const inspectedSlot = (inspectedIdx !== null) ? this.player.inv.slots[inspectedIdx] : null;
      const cardRarity = this._getItemRarity(inspectedSlot ? inspectedSlot.item : null);
      this._drawGlassPanel(cardX, cardY, cardW, cardH, inspectedSlot ? cardRarity.border : "#344056", 8, 0, false);

      if (inspectedSlot) {
        const activeItem = inspectedSlot.item;
        const idata = ITEM_DEFINITIONS[activeItem] || {};
        const bdata = BLOCK_DATA[activeItem] || {};

        this.drawItemIcon(this.ctx, activeItem, cardX + 12, cardY + 12, 32, 32);

        const rawName = bdata.name || String(activeItem);
        const nameLines = this._wrapText(rawName, 110, "bold 11px system-ui, -apple-system, sans-serif").slice(0, 2);
        this.ctx.fillStyle = cardRarity.border === "#52607a" ? COLOR_GOLD : cardRarity.border;
        this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(nameLines[0] || rawName, cardX + 52, cardY + (nameLines.length > 1 ? 20 : 24));
        if (nameLines.length > 1) {
          this.ctx.fillText(nameLines[1], cardX + 52, cardY + 33);
        }

        this.ctx.fillStyle = COLOR_CYAN;
        this.ctx.font = "bold 9px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`${cardRarity.label} ${idata.type ? idata.type.toUpperCase() : "BLOCK"}`, cardX + 52, cardY + (nameLines.length > 1 ? 47 : 38));

        this.ctx.fillStyle = COLOR_WHITE;
        this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        let statStr = `Count: x${inspectedSlot.count}`;
        if (idata.dmg) statStr = `DMG: ${idata.dmg}${idata.aoe ? " · 3x3 AOE" : ""}`;
        else if (idata.defense) statStr = `DEF: +${idata.defense} (${idata.slot})`;
        else if (idata.mult) statStr = `Speed: ${idata.mult}x (T${idata.tier || 0})`;
        else if (idata.heal) statStr = `Restore: +${idata.heal} HP`;
        else if (idata.buff === "speed") statStr = "+50% Speed (30s)";
        else if (bdata.mohs) statStr = `Mohs ${bdata.mohs} · x${inspectedSlot.count}`;
        this.ctx.fillText(statStr, cardX + 12, cardY + 62);

        const descText = bdata.desc || idata.desc || (idata.veinMiner ? "Mines connected veins." : "Expedition gear & materials.");
        const descLines = this._wrapText(descText, cardW - 24, "11px system-ui, -apple-system, sans-serif");
        this.ctx.fillStyle = "#aebbd1";
        this.ctx.font = "11px system-ui, -apple-system, sans-serif";
        let dy = cardY + 84;
        for (const dl of descLines.slice(0, 3)) {
          this.ctx.fillText(dl, cardX + 12, dy);
          dy += 15;
        }

        const isSelActive = (this.selectedInvSlot !== null && this.player.inv.slots[this.selectedInvSlot]);
        if (isSelActive && (idata.type === "consumable" || idata.type === "armor")) {
          const btnLabel = (idata.type === "consumable") ? "USE ITEM" : "EQUIP GEAR";
          const actBtn = { x: cardX + 12, y: cardY + 138, w: cardW - 24, h: 24 };
          const actHov = this._isHovered(actBtn.x, actBtn.y, actBtn.w, actBtn.h);
          if (actHov) cursor = "pointer";
          this._drawButton(actBtn.x, actBtn.y, actBtn.w, actBtn.h, btnLabel, COLOR_EXP, actHov, false, 11);
        } else {
          this.ctx.fillStyle = "#7a869e";
          this.ctx.font = "10px system-ui, -apple-system, sans-serif";
          this.ctx.fillText("Click to move · R-Click quick-use", cardX + 12, cardY + 154);
        }
      } else {
        this.ctx.fillStyle = "#5c6982";
        this.ctx.font = "11px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText("Click or hover a slot", cardX + cardW / 2, cardY + 76);
        this.ctx.fillText("to inspect properties", cardX + cardW / 2, cardY + 94);
        this.ctx.textAlign = "left";
      }

      // Search & Filter Bar
      const searchRect = { x: INV_UI_X + 20, y: INV_UI_Y + 238, w: 146, h: 26 };
      if (this._isHovered(searchRect.x, searchRect.y, searchRect.w, searchRect.h)) cursor = "text";
      this._drawGlassPanel(searchRect.x, searchRect.y, searchRect.w, searchRect.h, this.searchActive ? COLOR_CYAN : "#404c64", 4, 0, false);
      const sBlink = this.searchActive && (Math.floor(this.uiTick / 25) % 2 === 0);
      this.ctx.fillStyle = (this.searchQuery || this.searchActive) ? COLOR_WHITE : "#7c8599";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText((this.searchQuery || (this.searchActive ? "" : "Search...")) + (sBlink ? "|" : ""), searchRect.x + 8, searchRect.y + 17);

      const catDefs = [
        { id: "ALL", w: 40 },
        { id: "TOOLS", w: 54 },
        { id: "WEAPONS", w: 68 },
        { id: "ARMOR", w: 54 },
        { id: "TECH", w: 46 },
        { id: "ROCKETS", w: 66 },
        { id: "BLOCKS", w: 58 }
      ];
      let catX = INV_UI_X + 174;
      for (const c of catDefs) {
        const isSel = (this.craftCategory === c.id);
        const cHov = this._isHovered(catX, INV_UI_Y + 238, c.w, 26);
        if (cHov) cursor = "pointer";
        this._drawButton(catX, INV_UI_Y + 238, c.w, 26, c.id, isSel ? COLOR_GOLD : "#6e7c96", cHov, false, 10);
        catX += c.w + 4;
      }

      const readyRect = { x: INV_UI_X + 592, y: INV_UI_Y + 238, w: 66, h: 26 };
      const readyHov = this._isHovered(readyRect.x, readyRect.y, readyRect.w, readyRect.h);
      if (readyHov) cursor = "pointer";
      this._drawButton(
        readyRect.x,
        readyRect.y,
        readyRect.w,
        readyRect.h,
        "READY",
        this.craftOnlyAvailable ? COLOR_EXP : "#6e7c96",
        readyHov,
        false,
        10
      );

      const displayedRecipes = this.getFilteredRecipes();
      const maxScroll = Math.max(0, displayedRecipes.length - 8);
      if (this.recipeScrollOffset > maxScroll) this.recipeScrollOffset = maxScroll;

      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      const startIdx = displayedRecipes.length > 0 ? this.recipeScrollOffset + 1 : 0;
      const endIdx = Math.min(displayedRecipes.length, this.recipeScrollOffset + 8);
      this.ctx.fillText(`${startIdx}-${endIdx} / ${displayedRecipes.length}`, INV_UI_X + 706, INV_UI_Y + 255);

      const upBtn = { x: INV_UI_X + 756, y: INV_UI_Y + 238, w: 28, h: 26 };
      const dnBtn = { x: INV_UI_X + 790, y: INV_UI_Y + 238, w: 28, h: 26 };
      const upHov = this.recipeScrollOffset > 0 && this._isHovered(upBtn.x, upBtn.y, upBtn.w, upBtn.h);
      const dnHov = this.recipeScrollOffset < maxScroll && this._isHovered(dnBtn.x, dnBtn.y, dnBtn.w, dnBtn.h);
      if (upHov || dnHov) cursor = "pointer";
      this._drawButton(upBtn.x, upBtn.y, upBtn.w, upBtn.h, "▲", COLOR_GOLD, upHov, this.recipeScrollOffset <= 0, 11);
      this._drawButton(dnBtn.x, dnBtn.y, dnBtn.w, dnBtn.h, "▼", COLOR_GOLD, dnHov, this.recipeScrollOffset >= maxScroll, 11);
      this.ctx.textAlign = "left";

      // Recipe List Rows (8 visible rows)
      const stationTags = {
        hand: "HAND",
        workbench: "BENCH",
        furnace: "FORGE",
        assembler: "ASSEM",
        launchpad: "PAD",
        particle_collider: "COLLID"
      };
      const visibleSlice = displayedRecipes.slice(this.recipeScrollOffset, this.recipeScrollOffset + 8);

      if (visibleSlice.length === 0) {
        this._drawGlassPanel(INV_UI_X + 20, INV_UI_Y + 272, 800, 120, "#2f3b52", 8, 0, false);
        this.ctx.fillStyle = "#8a99b5";
        this.ctx.font = "13px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText("No matching recipes found. Clear filters or toggle READY off to view locked recipes.", INV_UI_X + 420, INV_UI_Y + 336);
        this.ctx.textAlign = "left";
      }

      for (let idx = 0; idx < visibleSlice.length; idx++) {
        const rec = visibleSlice[idx];
        const recY = INV_UI_Y + 272 + idx * 34;

        const reqStation = rec.station || "hand";
        const stTag = stationTags[reqStation] || reqStation.toUpperCase();
        const canCraft = this.isRecipeCraftable(rec);
        const reqTexts = [];
        for (const [rk, ramt] of Object.entries(rec.req)) {
          const have = this.player.inv.countItem(rk);
          const rName = BLOCK_DATA[rk]?.name || rk;
          reqTexts.push(`${rName} ${have}/${ramt}`);
        }

        const resRarity = this._getItemRarity(rec.result);
        this._drawGlassPanel(
          INV_UI_X + 20,
          recY,
          800,
          30,
          canCraft ? resRarity.border : "#2a3346",
          4,
          0,
          false
        );

        this.drawItemIcon(this.ctx, rec.result, INV_UI_X + 26, recY + 5, 20, 20);

        const rName = BLOCK_DATA[rec.result]?.name || String(rec.result);
        const qtyStr = rec.count > 1 ? ` x${rec.count}` : "";
        let recTitle = `[${stTag}] ${rName}${qtyStr}`;
        this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
        while (recTitle.length > 6 && this.ctx.measureText(recTitle).width > 268) {
          recTitle = recTitle.slice(0, -1);
        }
        if (recTitle.length < (`[${stTag}] ${rName}${qtyStr}`).length) recTitle = recTitle.slice(0, -1) + "…";
        this.ctx.fillStyle = canCraft ? COLOR_GOLD : "#8c96ab";
        this.ctx.fillText(recTitle, INV_UI_X + 52, recY + 19);

        let reqJoined = reqTexts.join(" · ");
        this.ctx.font = "11px system-ui, -apple-system, sans-serif";
        while (reqJoined.length > 6 && this.ctx.measureText(reqJoined).width > 398) {
          reqJoined = reqJoined.slice(0, -1);
        }
        if (reqJoined.length < reqTexts.join(" · ").length) reqJoined = reqJoined.slice(0, -1) + "…";
        this.ctx.fillStyle = canCraft ? COLOR_EXP : "#7f889c";
        this.ctx.fillText(reqJoined, INV_UI_X + 332, recY + 19);

        const craftBtn = { x: INV_UI_X + 744, y: recY + 4, w: 68, h: 22 };
        const craftHov = canCraft && this._isHovered(craftBtn.x, craftBtn.y, craftBtn.w, craftBtn.h);
        if (craftHov) cursor = "pointer";
        this._drawButton(craftBtn.x, craftBtn.y, craftBtn.w, craftBtn.h, "CRAFT", canCraft ? COLOR_EXP : "#485266", craftHov, !canCraft, 10);
      }

      if (this.craftToastTimer > 0 && this.craftToastText) {
        this._drawGlassPanel(INV_UI_X + 240, INV_UI_Y - 34, 360, 28, COLOR_EXP, 6, 0, false);
        this.ctx.fillStyle = COLOR_EXP;
        this.ctx.font = "bold 12px system-ui, -apple-system, sans-serif";
        this.ctx.textAlign = "center";
        this.ctx.fillText(`✓ ${this.craftToastText}`, INV_UI_X + 420, INV_UI_Y - 16);
        this.ctx.textAlign = "left";
      }
    }

    // 9. Interplanetary Star Map Modal
    if (this.state === "STAR_MAP") {
      this.ctx.fillStyle = "rgba(4, 7, 14, 0.72)";
      this.ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

      this._drawGlassPanel(INV_UI_X, INV_UI_Y, INV_UI_W, INV_UI_H, COLOR_CYAN, 14, 50);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 19px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "left";
      this.ctx.fillText("AEROSPACE STAR MAP · TIERS 1–15", INV_UI_X + 24, INV_UI_Y + 33);

      const maxOffset = Math.max(0, PLANET_ORDER.length - 4);
      const upBtn = { x: INV_UI_X + 720, y: INV_UI_Y + 12, w: 32, h: 28 };
      const dnBtn = { x: INV_UI_X + 758, y: INV_UI_Y + 12, w: 32, h: 28 };
      const closeBtn = { x: INV_UI_X + 798, y: INV_UI_Y + 10, w: 30, h: 30 };

      const upHov = this.planetScrollOffset > 0 && this._isHovered(upBtn.x, upBtn.y, upBtn.w, upBtn.h);
      const dnHov = this.planetScrollOffset < maxOffset && this._isHovered(dnBtn.x, dnBtn.y, dnBtn.w, dnBtn.h);
      const clHov = this._isHovered(closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h);
      if (upHov || dnHov || clHov) cursor = "pointer";

      this._drawButton(upBtn.x, upBtn.y, upBtn.w, upBtn.h, "▲", COLOR_GOLD, upHov, this.planetScrollOffset <= 0, 12);
      this._drawButton(dnBtn.x, dnBtn.y, dnBtn.w, dnBtn.h, "▼", COLOR_GOLD, dnHov, this.planetScrollOffset >= maxOffset, 12);
      this._drawButton(closeBtn.x, closeBtn.y, closeBtn.w, closeBtn.h, "✕", COLOR_HP, clHov, false, 14);

      const visiblePlanets = PLANET_ORDER.slice(this.planetScrollOffset, this.planetScrollOffset + 4);
      for (let idx = 0; idx < visiblePlanets.length; idx++) {
        const pKey = visiblePlanets[idx];
        const pdata = PLANET_DATA[pKey];
        const cardY = INV_UI_Y + 68 + idx * 116;
        const isCurrent = (pKey === this.world.current_planet);
        const hasRocket = !pdata.req_rocket || this.player.inv.countItem(pdata.req_rocket) > 0;

        this._drawGlassPanel(INV_UI_X + 22, cardY, 796, 104, isCurrent ? COLOR_GOLD : hasRocket ? COLOR_CYAN : "#3a465e", 8, 0, false);

        const pCol = BLOCK_DATA[pdata.surface_block]?.color || pdata.sky_color || COLOR_CYAN;
        const orbCx = INV_UI_X + 66;
        const orbCy = cardY + 52;
        const grad = this.ctx.createRadialGradient(orbCx - 7, orbCy - 7, 4, orbCx, orbCy, 26);
        grad.addColorStop(0, "#ffffff");
        grad.addColorStop(0.28, pCol);
        grad.addColorStop(1, "rgba(10, 15, 28, 0.95)");
        this.ctx.fillStyle = grad;
        this.ctx.beginPath();
        this.ctx.arc(orbCx, orbCy, 24, 0, Math.PI * 2);
        this.ctx.fill();
        this.ctx.strokeStyle = isCurrent ? COLOR_GOLD : "rgba(255, 255, 255, 0.35)";
        this.ctx.lineWidth = 2;
        this.ctx.stroke();

        if (pdata.ore_block) {
          this.drawItemIcon(this.ctx, pdata.ore_block, INV_UI_X + 74, cardY + 60, 20, 20);
        }

        this.ctx.fillStyle = isCurrent ? COLOR_GOLD : COLOR_WHITE;
        this.ctx.font = "bold 16px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`${pdata.name}  ·  Tier ${pdata.tier}${isCurrent ? "  [CURRENT SECTOR]" : ""}`, INV_UI_X + 108, cardY + 28);

        this.ctx.fillStyle = COLOR_CYAN;
        this.ctx.font = "12px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(`Gravity: ${pdata.gravity}g   |   Hazard: ${pdata.hazard}`, INV_UI_X + 108, cardY + 51);

        this.ctx.fillStyle = hasRocket ? COLOR_EXP : COLOR_HP;
        this.ctx.font = "bold 11px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(
          `Vessel: ${pdata.req_rocket || "Standard Shuttle"}  (${hasRocket ? "READY" : "CRAFT REQUIRED"})`,
          INV_UI_X + 108,
          cardY + 70
        );

        this.ctx.fillStyle = "#a7b4cc";
        this.ctx.font = "12px system-ui, -apple-system, sans-serif";
        this.ctx.fillText(pdata.desc, INV_UI_X + 108, cardY + 90);

        const lBtn = { x: INV_UI_X + 678, y: cardY + 34, w: 120, h: 36 };
        const canLaunch = !isCurrent && hasRocket;
        const lHov = canLaunch && this._isHovered(lBtn.x, lBtn.y, lBtn.w, lBtn.h);
        if (lHov) cursor = "pointer";
        const lLabel = isCurrent ? "ORBITING" : hasRocket ? "LAUNCH" : "LOCKED";
        const lCol = isCurrent ? "#62718a" : hasRocket ? COLOR_GOLD : COLOR_HP;
        this._drawButton(lBtn.x, lBtn.y, lBtn.w, lBtn.h, lLabel, lCol, lHov, !canLaunch, 13);
      }

      this.ctx.fillStyle = "#8a99b5";
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText(
        `Showing tiers ${this.planetScrollOffset + 1}–${Math.min(PLANET_ORDER.length, this.planetScrollOffset + 4)} of ${PLANET_ORDER.length} · Use ▲/▼ or ↑/↓ to browse`,
        INV_UI_X + INV_UI_W / 2,
        INV_UI_Y + INV_UI_H - 16
      );
      this.ctx.textAlign = "left";
    }

    // 10. Pause Overlay Modal
    if (this.state === "PAUSE") {
      this.ctx.fillStyle = "rgba(6, 8, 14, 0.80)";
      this.ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);

      this._drawGlassPanel(SCREEN_WIDTH / 2 - 220, 135, 440, 410, COLOR_GOLD, 14, 54);

      this.ctx.fillStyle = COLOR_GOLD;
      this.ctx.font = "bold 24px system-ui, -apple-system, sans-serif";
      this.ctx.textAlign = "center";
      this.ctx.fillText("EXPEDITION PAUSED", SCREEN_WIDTH / 2, 169);

      this.ctx.fillStyle = COLOR_CYAN;
      this.ctx.font = "12px system-ui, -apple-system, sans-serif";
      this.ctx.fillText(`${this.world.current_planet} · Level ${this.player.level} ${this.player.pClass}`, SCREEN_WIDTH / 2, 200);

      const pauseOpts = [
        { label: "RESUME SECTOR", y: 215, color: COLOR_CYAN },
        { label: "SAVE SECTOR PROGRESS", y: 269, color: COLOR_GOLD },
        { label: `AUDIO: ${this.sound.muted ? "MUTED" : "ON"}`, y: 323, color: this.sound.muted ? COLOR_HP : COLOR_EXP },
        { label: "CONTROLS & GUIDE", y: 377, color: COLOR_CYAN },
        { label: "SAVE & QUIT TO SECTORS", y: 431, color: COLOR_HP }
      ];

      const bx = SCREEN_WIDTH / 2 - 165;
      for (const opt of pauseOpts) {
        const hov = this._isHovered(bx, opt.y, 330, 42);
        if (hov) cursor = "pointer";
        this._drawButton(bx, opt.y, 330, 42, opt.label, opt.color, hov, false, 13);
      }
      this.ctx.textAlign = "left";
    }

    // 11. Controls Modal (opened during gameplay / pause)
    if (this.state === "CONTROLS") {
      this.ctx.fillStyle = "rgba(6, 8, 14, 0.78)";
      this.ctx.fillRect(0, 0, SCREEN_WIDTH, SCREEN_HEIGHT);
      if (this._drawControlsModal()) cursor = "pointer";
    }

    this.canvas.style.cursor = cursor;
  }

  // ===========================================================================
  // CONTINUOUS ANIMATION LOOP
  // ===========================================================================

  run() {
    const FIXED_DT = 1000 / 60;
    let lastTime = performance.now();
    let accumulator = 0;

    const loop = (now) => {
      const dt = Math.min(100, Math.max(0, now - lastTime));
      lastTime = now;
      accumulator += dt;

      let steps = 0;
      while (accumulator >= FIXED_DT && steps < 4) {
        this.update();
        accumulator -= FIXED_DT;
        steps++;
      }

      this.draw();
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}
// =============================================================================
// ASTROSTRATA: REIGNITION — COMPLETE ZERO-DEPENDENCY ENGINE (PART 5 / 5)
// Bulletproof Engine Bootstrapper, Audio Unlock, Hardware Input Initialization
// =============================================================================

function startAstroStrataApp() {
  const overlay = document.getElementById("loading-overlay");
  const startBtn = document.getElementById("start-btn");

  let gameInstance = null;
  let dismissed = false;

  const dismissAndPlay = (e) => {
    if (dismissed) return;
    dismissed = true;

    if (e) {
      e.stopPropagation();
      if (e.cancelable) e.preventDefault();
    }

    window.removeEventListener("keydown", onSplashKey);

    // Initialize or resume the procedural Web Audio synthesizer on user gesture
    try {
      if (gameInstance && gameInstance.sound) {
        gameInstance.sound.init();
      }
    } catch (audioErr) {
      console.warn("Web Audio bootstrap deferred:", audioErr);
    }

    // Completely decouple and remove modal from DOM so canvas pointer events are never blocked
    if (overlay) {
      overlay.classList.add("fade-out");
      setTimeout(() => {
        if (overlay && overlay.parentNode) {
          overlay.parentNode.removeChild(overlay);
        }
      }, 350);
    }

    if (gameInstance) {
      gameInstance.draw();
    }
  };

  const onSplashKey = (e) => {
    if (e.code === "Enter" || e.code === "Space") {
      dismissAndPlay(e);
    }
  };

  if (startBtn) {
    startBtn.addEventListener("click", dismissAndPlay);
    startBtn.addEventListener("touchend", dismissAndPlay, { passive: false });
  }
  if (overlay) {
    overlay.addEventListener("click", dismissAndPlay);
    overlay.addEventListener("touchend", dismissAndPlay, { passive: false });
  }
  window.addEventListener("keydown", onSplashKey);

  // Handle dynamic screen resizing and Retina pixel ratio updates
  window.addEventListener("resize", () => {
    if (gameInstance && gameInstance.canvas) {
      gameInstance.dpr = Math.min(window.devicePixelRatio || 1, 2);
      gameInstance.canvas.width = Math.floor(SCREEN_WIDTH * gameInstance.dpr);
      gameInstance.canvas.height = Math.floor(SCREEN_HEIGHT * gameInstance.dpr);
      gameInstance.draw();
    }
  });

  try {
    gameInstance = new AstroStrataEngine();
    gameInstance.run();
  } catch (err) {
    console.error("Game engine startup error:", err);
    alert("Engine Startup Error: " + err.message);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startAstroStrataApp);
} else {
  startAstroStrataApp();
}
