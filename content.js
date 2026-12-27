"use strict";
const groups={
 Travel:['home_charm','portal_pad','portal_key','key_ring'],
 Tools:['omni_tool','iron_omni_tool','quarry_pickaxe','iron_quarry_pickaxe','deep_digger','iron_deep_digger','harvester_hoe','diamond_harvester_hoe','spawner_wrench','tanning_rack','bridge_builder'],
 Storage:['xp_storage','magnet_hopper','item_magnet','sorter','hot_deposit'],
 Workstations:['stone_uncrafter','iron_uncrafter','diamond_uncrafter','netherite_uncrafter','glitched_uncrafter','recipe_storage','unenchanter','stone_xp_recycler','iron_xp_recycler','diamond_xp_recycler','netherite_xp_recycler'],
 Survival:['utility_guide','safari_net','miners_lantern','dirt_slab','grass_slab','farmland_slab','dirt_path_slab','mob_head','lantern_light'],
 Beds:Object.keys(catalog).filter(k=>k.endsWith('_private_bed')),
 Legacy:['multiblock_pickaxe','excavator_shovel']
};
const featured=['home_charm','xp_storage','stone_xp_recycler','magnet_hopper','omni_tool','diamond_uncrafter','safari_net','portal_pad','utility_guide','bridge_builder','quarry_pickaxe','item_magnet','harvester_hoe','miners_lantern'];
const order=[...new Set([...featured,...Object.values(groups).flat()])];
for(const [group,ids] of Object.entries(groups)) for(const id of ids)catalog[id].group=group;
function describe(key,short,...tips){Object.assign(catalog[key],{short,tips})}
describe('home_charm','Bind a safe spot and return from anywhere.',
 'Stand where you want to return. Sneak and right-click a normal block with the charm. It saves your position, even across dimensions. A red roof turns green when bound.',
 'Right-click in the air to travel. Leave two clear blocks over solid ground. The clock hand shows the 30-second cooldown. Travel costs no pearls by default.',
 'To rename one charm, hold it in your main hand and a named name tag in your offhand. Right-click a cartography table to copy the name.',
 'Put the name tag away. Right-click the cartography table with the bound charm to lock or unlock it. A keyhole marks a locked charm. Unlock it before rebinding or clearing the destination.',
 'To clear an unlocked charm, sneak and right-click the cartography table. Binding separates one charm from a stack. A bound charm occupies five bundle spaces.');
describe('portal_pad','Build a landing spot for a portal route.',
 'Place a pad at each end of the route. Leave two air blocks above each pad. Bind a Portal Key to the destination, then use it on the departure pad.',
 'Keep the destination pad in place. Pads work across dimensions and do not restrict access by owner. The recipe uses an ender pearl.');
describe('portal_key','Carry one destination between Portal Pads.',
 'Sneak and right-click the destination pad with a key. Right-click another pad with that key to travel. Bind a second key to the starting pad for the return trip.',
 'The cooldown is 60 seconds. Travel costs zero pearls by default. Keep the destination clear and leave the pad in place.');
describe('key_ring','Carry up to five Portal Keys by default.',
 'In your inventory, right-click a Portal Key onto the ring or the ring onto a key. Right-click the ring with an empty cursor to remove the selected key.',
 'Sneak and use the ring in the air to cycle keys. Use it on a Portal Pad to travel. Sneak and use it on a pad to bind the selected key.');
const ench='At an enchanting table, look for Efficiency, Fortune, Silk Touch or Unbreaking. Fortune and Silk Touch conflict. Add Mending with a book at an anvil.';
const wear='Unbreaking is available at an enchanting table. Add Mending with an enchanted book at an anvil.';
for(const k of groups.Tools.slice(0,8)){
 const iron=k.startsWith('iron_')||k==='harvester_hoe';
 const tier=iron?'Iron tier. Base mining speed 6. Repair with iron ingots.':'Diamond tier. Base mining speed 9. Repair with diamonds.';
 if(k.endsWith('omni_tool'))describe(k,'Mine, chop and dig with a single tool.',
 'Use it as a pickaxe, axe or shovel. Right-click a log to strip it, or copper to remove wax or scrape one stage of oxidation. Each successful transformation uses one durability.',
 'In Survival, break the trunk of a natural tree with the Omni Tool to fell it. Sneak for one block with the built-in defaults. Standalone FallingTree takes precedence when installed.',tier,ench);
 else if(k.endsWith('harvester_hoe'))describe(k,'Till a 3 × 3 patch or harvest and replant.',
 'Right-click dirt, grass or a dirt path with air above it. The hoe spends one durability per block tilled.',
 'Right-click mature wheat, carrots, potatoes or beetroot to harvest and replant. One seed or crop from the drops goes back into the soil.',tier,ench);
 else describe(k,k.includes('quarry')?'Cut a 3 × 3 face through rock.':'Clear a 3 × 3 patch of loose ground.',
 'Break a '+(k.includes('quarry')?'pickaxe':'shovel')+' block to clear up to eight more blocks in the same tool category. The cut runs across your line of sight. Face a wall for a vertical cut or look down for a horizontal layer.',
 'Sneak to break only the targeted block. Check the other side of the surface before cutting. Extra blocks use durability.',tier,ench);
}
describe('spawner_wrench','Pick up a spawner and move it intact.',
 'Right-click a spawner to store it in the wrench. Its name shows the captured mob type. Keep the loaded wrench safe.',
 'Right-click a block face with free space next to it to place the stored spawner. Placement costs one durability. A new wrench has eight durability.',wear);
describe('tanning_rack','Turn four rotten flesh into one leather.',
 'Carry the rack in one hand and at least four rotten flesh in the other. Right-click to tan one batch. This handheld tool has 128 durability and spends one per conversion.',wear);
describe('bridge_builder','Extend a bridge up to eight blocks at once.',
 'Hold the builder in your main hand and building blocks in your offhand. Face along the bridge and right-click the starting block. The line extends at the same height until blocked.',
 'Use planks, stone, cobblestone, dirt, deepslate or cobbled deepslate. Each placed block consumes one material and one of the builder’s 256 durability points.',wear);
describe('magnet_hopper','Collect loose drops with a range and filter.',
 'The red and blue rim marks a Magnet Hopper. It skips custom-named gear during pickup and automatic transfers in both directions, even with a matching filter. Set a filter before feeding an XP Recycler to protect other valuables.',
 'Right-click for the five-slot hopper. Sneak and right-click to configure the radius from 0 to 16. Radius 5 covers 11 blocks across each axis, including height.',
 'Place one actual item in the Filter slot to attract that item type. Leave it empty to attract all eligible drops. Breaking the hopper drops the filter.',
 'Feed items into an attached container. Power with redstone to disable the hopper. Radius 0 switches off extra attraction but keeps normal hopper intake. The filter applies only to attraction. Named gear stays protected during transfers.');
describe('item_magnet','Pull drops toward you from five blocks away.',
 'Right-click to toggle the magnet. Keep it in your inventory while active. Turn it off near a farm if you want hoppers to collect the drops.');
describe('sorter','Sort your inventory or a storage container.',
 'Use it in the air for your inventory, or on a chest, barrel, shulker box or chested mob to sort that storage. Sneak and use in the air to cycle generic, alphabetical and color order.',
 'Locked containers are respected. Your hotbar is skipped by default.');
describe('hot_deposit','Send matching items to nearby storage.',
 'Punch the placed block. Items go to chests, barrels and shulker boxes that already contain the same item. Seed each target chest with one example first.',
 'Right-click empty-handed to see its range. The default radius is six blocks and deposits skip your hotbar. The default starter kit includes a Sorter and three Hot Deposits.',
 'Point a hopper into Hot Deposit to sort one item per transfer. Only a hopper feeding this block triggers sorting. Place a chest, shulker box or hopper underneath for leftovers. Anything it cannot accept drops beside the block.',
 'Place a crafting table directly on top and feed items from the side. Browse supplies with the arrows below your hotbar. With an empty cursor, left-click to take a stack or right-click to take half. The recipe book uses your inventory first, then nearby storage.',
 'Custom-named equipment stays in your inventory or the input hopper, even if enchanted. Linked crafting skips it too. Named materials and books can still move.');
const timeout='After 96 game ticks without progress (about 4.8 seconds), a hopper directly below receives the stalled stack. Anything it cannot accept drops beside the station. Each successful operation resets the timer.';
const salvage='At default settings, items with at least 50% durability and items without durability give full returns. Below 50%, each material returns half rounded up separately. A worn iron pickaxe gives two iron ingots and one stick.';
const batches='Use full batches. Two stone slabs recover one stone. Four regular torches recover one coal and one stick. Eligible tuff variants return regular tuff. Generic wood favors oak and generic stone favors cobblestone.';
const tiers=['stone','iron','diamond','netherite'];
tiers.forEach((tier,i)=>{
 const up=i?'Upgrade the '+tiers[i-1]+' station using the grid shown. ':'Start with the basic station. ';
 const next=i<3?'If a recipe exceeds this tier, try the '+tiers[i+1]+' version.':'This is the highest standard tier.';
 describe(tier+'_uncrafter','Recover ingredients from crafted items.',up+'Right-click the station with a crafted item or send inputs through a hopper. Place a chest below to collect the output. '+next,salvage,batches,'For items from other mods, an adjacent Recipe Storage can select a compatible recipe. Built-in items keep their default route.',timeout);
 describe(tier+'_xp_recycler',`Earn ${i+1} XP per item plus an enchantment refund.`,
  up+`Feed items by hand or hopper. Each eligible item is consumed for ${i+1} XP, plus a grindstone refund for non-curse enchantments. The recycler rejects every custom-named item, including ordinary materials. A named item stays in your hand and gives no XP.`,
  'Place XP Storage directly below to bank the points. Without it, XP orbs appear above the recycler. A full tank pauses recycling. If it stays full, the input drops beside the recycler because the tank occupies the hopper position.',timeout,
  'Use an Uncrafter to recover materials or an Unenchanter to save enchantments. The animated pool is decorative.');
});
describe('xp_storage','Collect XP from a recycler and withdraw it by hand.',
 'Place XP Storage directly below an XP Recycler. Leave one side open so you can reach the tank. Feed the recycler by hand or hopper.',
 'With an empty hand, right-click the tank to take up to 7 XP points. Sneak-right-click to take all. The message shows how much you took and how much remains.',
 'A full tank pauses the recycler. Extra XP from the last item waits in the recycler and can refill the tank immediately after a withdrawal.',
 'Aim a dispenser at an empty space below the recycler. One pulse places a tank with its stored XP. If the space is blocked, the dispenser keeps it.',
 'Withdraw XP within 96 stalled ticks to keep automated input from dropping beside the recycler.',
 'Mine the tank with a pickaxe to move it. The dropped item keeps its XP, even if a piston dislodges it. Lowering the configured capacity also preserves stored points.');
describe('glitched_uncrafter','Spend XP for a chance at double materials.',
 'Use a Bottle o’ Enchanting to add a charge, up to 64. An uncraft costs a stored charge or one experience level. Each use has a 25% chance to double the recovered materials.',salvage,batches,timeout);
describe('unenchanter','Move enchantments from equipment to books.',
 'Use unnamed enchanted gear to recover the item and one book per enchantment. No blank book is needed. The Unenchanter, also called the Disenchanter, rejects custom-named gear intact.',
 'A book with multiple enchantments splits into separate books. A single-enchantment book stays intact. After removing enchantments, you can uncraft eligible gear at its usual tier even if it was enchanted at an anvil.',timeout);
describe('recipe_storage','Inspect a reverse recipe and choose a route.',
 'Use a crafted item on the block to inspect its recipe. For items from other mods, repeat to cycle compatible recipes. Put Recipe Storage next to the Uncrafter to apply the selected route.',
 'Built-in items use their default reverse recipe. An unsupported item needs a compatible recipe from its mod or a data pack.');
describe('utility_guide','Open an illustrated guide inside Minecraft.',
 'Place a book directly above paper in the crafting table. Right-click the guide in air, use the arrows to turn pages and hover over ingredients for their names.');
describe('safari_net','Capture one mob and release it elsewhere.',
 'Right-click an eligible mob to capture it. A full net shows the mob type. Right-click a block with room alongside it to release the mob. Release consumes the net in Survival.',
 'Free a leashed mob or dismount it first. The net excludes riders, mounts with passengers, other players’ tamed pets, wardens, the Wither and the Ender Dragon.');
describe('miners_lantern','Carry a moving light in your offhand.',
 'Put the lantern in your offhand. It creates temporary level-14 light in air that other players can see. The light fades behind you. Water or another block at your feet prevents placement.');
describe('dirt_slab','Craft six half-height blocks from three dirt.',
 'Place the slabs with air above. Nearby grass and enough light allow grass to spread. Use a hoe for farmland or a shovel for a path. You can plant crops on farmland slabs.');
describe('grass_slab','Grow grass on a Dirt Slab.','Leave air and light above a Dirt Slab near grass. Grass can spread onto it. Use a hoe or shovel on the grassy slab to create farmland or a path.');
describe('farmland_slab','Grow crops on a half-height farm.','Use a hoe on a Dirt Slab or Grass Slab with air above it. Hydrate the soil near water as you would regular farmland. Plant crops on top.');
describe('dirt_path_slab','Make a half-height path.','Use a shovel on a Dirt Slab or Grass Slab with clear space above it.');
describe('mob_head','Collect a named trophy from a mob drop.','The default head chance is 1% per mob death. Mobs with a vanilla head or skull drop that item. Others give a named collectible with a shared skull appearance.');
describe('lantern_light','Temporary light from the Miner’s Lantern.','This light block appears automatically around your feet when your offhand lantern has space. It fades on its own and cannot be crafted.');
describe('multiblock_pickaxe','Legacy form of the Diamond Quarry Pickaxe.','A player carrying this older item gets the current Diamond Quarry Pickaxe automatically. Use the current recipe for new tools.');
describe('excavator_shovel','Legacy form of the Diamond Deep Digger.','A player carrying this older item gets the current Diamond Deep Digger Shovel automatically. Use the current recipe for new tools.');
for(const k of groups.Beds)describe(k,'Set your spawn without adding villager housing.',
 'Combine a matching regular bed and any sign in any two slots. The bed keeps its color and gains an oak headboard. Sleep or set your spawn as usual.',
 'Private Beds are designed to stay out of villager housing. They do not restrict which players can use them.');
const lessons=[
 ['xp','XP Storage','Build a hands-free XP recycler','Place XP Storage on the ground and an XP Recycler directly on top. Aim a Magnet Hopper into the recycler. Sneak-right-click the hopper and set a filter before feeding items you might want to keep.','Stone pays 1 XP per item, iron 2, diamond 3 and netherite 4, plus eligible enchantment refunds. A full tank can signal a redstone lamp. Drain it within 96 stalled ticks or the input drops beside the recycler. Empty-hand right-click takes up to 7 points. Sneak-right-click takes all.','xp_storage','magnet_hopper','stone_xp_recycler','iron_xp_recycler','diamond_xp_recycler','netherite_xp_recycler'],
 ['travel','Home Charm','Name and lock a destination','Stand at the spot and sneak-right-click an ordinary block. To label the charm, hold it in your main hand and a named name tag in your offhand. Use a cartography table.','Put the tag away. Use the table again to toggle the lock. A keyhole means the destination is protected from changes. To clear it, unlock it first and sneak-use the table.','home_charm'],
 ['route','Portal Key','Make a two-way route','Place two Portal Pads with two air blocks above each. At home, sneak-use one key on the pad. Carry it to your outpost and use it on that pad to travel home.','Bind a second key at the outpost for the opposite direction. Store both on a Key Ring. Sneak-use the ring in air to cycle destinations.','portal_key','portal_pad','key_ring'],
 ['mining','Diamond Omni Tool','Fell trees and shape copper','In Survival, cut a trunk with an axe or Omni Tool. The built-in tool follows diagonal branches and wide trunks. Unsupported natural leaves clear after a cut. Placed leaves and leaves supported by other trees stay. Sneak near builds to cut one block.','By default, detection stops at 500 logs and trees over 100 logs are left standing after the first cut. A separate FallingTree installation takes precedence. Both Omni Tools also strip logs, remove wax and scrape copper.','omni_tool','iron_omni_tool'],
 ['enchant','Diamond Quarry Pickaxe','Enchant and repair your tools','Use an enchanting table for Efficiency, Fortune, Silk Touch or Unbreaking on both tiers of Omni Tool, Quarry Pickaxe, Deep Digger and Harvester Hoe. Choose between Fortune and Silk Touch.','The Spawner Wrench, Bridge Builder and Tanning Rack can roll Unbreaking. All these tools take Mending books at an anvil. Repair iron tools with ingots and diamond tools with diamonds.','quarry_pickaxe','spawner_wrench','unenchanter'],
 ['farm','Iron Harvester Hoe','Build a half-height farm','Craft six Dirt Slabs from a row of three dirt. Leave the space above them free and use a hoe to make farmland. Add water nearby and plant your crops.','Right-click mature wheat, carrots, potatoes or beetroot with the Harvester Hoe to collect the harvest and replant. One seed or crop goes back into the ground.','dirt_slab','farmland_slab','harvester_hoe'],
 ['storage','Hot Deposit','Route drops into storage','Aim a Magnet Hopper into a chest. Sneak-right-click it and put a sample in the filter slot. At radius 5, it collects matching dropped items across an 11 × 11 × 11 area.','For inventory unloading, place a Hot Deposit within six blocks of chests and put one matching item in each. Punch the station to put items away. Your hotbar stays put by default.','magnet_hopper','hot_deposit','sorter'],
 ['craft','Hot Deposit','Craft from nearby storage','Put a crafting table on Hot Deposit. Keep ingredients in nearby unlocked chests, barrels or shulker boxes. Open the table and use the arrows below your hotbar to browse the stacks.','Select a recipe. The table takes your ingredients first, then fills gaps from any storage page. Moving ingredients into the grid removes them from storage. Unused items return to you when you close the table.','hot_deposit'],
 ['reject','Stone XP Recycler','Catch rejected items','Put a hopper below an Uncrafter, Unenchanter or XP Recycler. After 96 ticks without progress, it catches rejected items. A full or missing hopper leaves the overflow beside the station. Adding more of the same item does not restart the timer.','An XP Recycler protects all custom-named items. To bank XP, replace the bottom hopper with XP Storage. Keep space beside the machine clear for rejected items and drain a full tank promptly.','stone_xp_recycler','xp_storage','unenchanter','stone_uncrafter'],
 ['salvage','Diamond Uncrafter','Recover the right materials',salvage,'Supply a full production batch. Stonecutter recipes take priority where supported. If the amount in your inventory looks short, check the container below the station.','diamond_uncrafter','recipe_storage','glitched_uncrafter'],
 ['drops','Mob Head','Find heads, eggs and equipment','The defaults give each mob death a 1% head roll and a 1% spawn egg roll when an egg exists. Each eligible equipped stack has a 100% default chance, including armor, hand items and saddles.','Equipment keeps its durability and enchantments. Curse of Vanishing and the mob drops game rule still apply. Server owners can change these percentages.','mob_head','safari_net','spawner_wrench']
];
