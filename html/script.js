let weapons = [
    // PISTOL
    {name:"Pistol", hash:"weapon_pistol", type:"pistol"},
    {name:"Pistol Mk2", hash:"weapon_pistol_mk2", type:"pistol"},
    {name:"Combat Pistol", hash:"weapon_combatpistol", type:"pistol"},
    {name:"AP Pistol", hash:"weapon_appistol", type:"pistol"},
    {name:"Taser", hash:"weapon_stungun", type:"pistol"},
    {name:"Pistol .50 Cal", hash:"weapon_pistol50", type:"pistol"},
    {name:"SNS Pistol", hash:"weapon_snspistol", type:"pistol"},
    {name:"Heavy Pistol", hash:"weapon_heavypistol", type:"pistol"},
    {name:"Vintage Pistol", hash:"weapon_vintagepistol", type:"pistol"},
    {name:"Flare Gun", hash:"weapon_flaregun", type:"pistol"},
    {name:"Marksman Pistol", hash:"weapon_marksmanpistol", type:"pistol"},
    {name:"Revolver", hash:"weapon_revolver", type:"pistol"},
    {name:"Revolver MK2", hash:"weapon_revolver_mk2", type:"pistol"},
    {name:"Double Action Revolver", hash:"weapon_doubleaction", type:"pistol"},
    {name:"Ray Pistol", hash:"weapon_raypistol", type:"pistol"},
    {name:"Ceramic Pistol", hash:"weapon_ceramicpistol", type:"pistol"},
    {name:"Navy Revolver", hash:"weapon_navyrevolver", type:"pistol"},
    {name:"Gadget Pistol", hash:"weapon_gadgetpistol", type:"pistol"},
    
    // SMG
    {name:"Micro SMG", hash:"weapon_microsmg", type:"smg"},
    {name:"SMG", hash:"weapon_smg", type:"smg"},
    {name:"SMG MK2", hash:"weapon_smg_mk2", type:"smg"},
    {name:"Assault SMG", hash:"weapon_assaultsmg", type:"smg"},
    {name:"Combat PDW", hash:"weapon_combatpdw", type:"smg"},
    {name:"Tec-9", hash:"weapon_machinepistol", type:"smg"},
    {name:"Mini SMG", hash:"weapon_minismg", type:"smg"},
    {name:"Raycarbine", hash:"weapon_raycarbine", type:"smg"},

    {name:"Machinegun", hash:"weapon_mg", type:"smg"},
    {name:"Combat MG", hash:"weapon_combatmg", type:"smg"},
    {name:"Combat MG MK2", hash:"weapon_combatmg_mk2", type:"smg"},
    {name:"Thompson SMG", hash:"weapon_gusenberg", type:"smg"},

    // SHOTGUN
    {name:"Pump Shotgun", hash:"weapon_pumpshotgun", type:"shotgun"},
    {name:"Pump Shotgun MK2", hash:"weapon_pumpshotgun_mk2", type:"shotgun"},
    {name:"Sawn-off Shotgun", hash:"weapon_sawnoffshotgun", type:"shotgun"},
    {name:"Assault Shotgun", hash:"weapon_assaultshotgun", type:"shotgun"},
    {name:"Bullpup Shotgun", hash:"weapon_bullpupshotgun", type:"shotgun"},
    {name:"Musket", hash:"weapon_musket", type:"shotgun"},
    {name:"Heavy Shotgun", hash:"weapon_heavyshotgun", type:"shotgun"},
    {name:"Double-barrel Shotgun", hash:"weapon_dbshotgun", type:"shotgun"},
    {name:"Auto Shotgun", hash:"weapon_autoshotgun", type:"shotgun"},
    {name:"Combat Shotgun", hash:"weapon_combatshotgun", type:"shotgun"},

    // rifle
    {name:"Assault Rifle", hash:"weapon_assaultrifle", type:"rifle"},
    {name:"Assault Rifle MK2", hash:"weapon_assaultrifle_mk2", type:"rifle"},
    {name:"Carbine Rifle", hash:"weapon_carbinerifle", type:"rifle"},
    {name:"Carbine Rifle MK2", hash:"weapon_carbinerifle_mk2", type:"rifle"},
    {name:"Advanced Rifle", hash:"weapon_advancedrifle", type:"rifle"},
    {name:"Special Carbine", hash:"weapon_specialcarbine", type:"rifle"},
    {name:"Specialcarbine MK2", hash:"weapon_specialcarbine_mk2", type:"rifle"},
    {name:"Bullpup Rifle", hash:"weapon_bullpuprifle", type:"rifle"},
    {name:"Bull Puprifle MK2", hash:"weapon_bullpuprifle_mk2", type:"rifle"},
    {name:"Compact Rifle", hash:"weapon_compactrifle", type:"rifle"},
    {name:"Military Rifle", hash:"weapon_militaryrifle", type:"rifle"},
    {name:"Heavy Rifle", hash:"weapon_heavyrifle", type:"rifle"},
    
    // SNIPER
    {name:"Sniper Rifle", hash:"weapon_sniperrifle", type:"sniper"},
    {name:"Heavy Sniper", hash:"weapon_heavysniper", type:"sniper"},
    {name:"Heavysniper MK2", hash:"weapon_heavysniper_mk2", type:"sniper"},
    {name:"Marksman Rifle", hash:"weapon_marksmanrifle", type:"sniper"},
    {name:"Marksman Rifle MK2", hash:"weapon_marksmanrifle_mk2", type:"sniper"},
    {name:"Precision Rifle", hash:"weapon_precisionrifle", type:"sniper"},
    
    // OUTRAS
    {name:"Bat", hash:"weapon_bat", type:"outras"},
    {name:"Broken Bottle", hash:"weapon_bottle", type:"outras"},
    {name:"Crowbar", hash:"weapon_crowbar", type:"outras"},
    {name:"Knife", hash:"weapon_knife", type:"outras"},
];

let category = "all";

window.addEventListener("message", e => {
    if (e.data.action === "open") {
        document.body.style.display = "block";
        render();
    }
});

function setCategory(cat, el) {
    category = cat;
    document.querySelectorAll(".tabs button").forEach(b => b.classList.remove("active"));
    if (el) el.classList.add("active");
    render();
}
  

document.getElementById("search").addEventListener("input", render);

function render() {
    let grid = document.getElementById("grid");
    grid.innerHTML = "";

    let search = document.getElementById("search").value.toLowerCase();

    weapons.filter(w => {
        if(category !== "all" && w.type !== category) return false;
        if(!w.name.toLowerCase().includes(search)) return false;
        return true;
    }).forEach(w => {
        // grid.innerHTML += `
        // <div class="card">
        //     <h3>${w.name}</h3>
        //     <button onclick="giveWeapon('${w.hash}')">EQUIPAR</button>
        // </div>`;
        grid.innerHTML += `
        <div class="card">
            <img src="img/${w.hash}.png" class="weapon-img">
            <h3>${w.name}</h3>
            <button onclick="giveWeapon('${w.hash}')">EQUIPAR</button>
        </div>`;
    });
}

function giveWeapon(hash) {
    fetch(`https://${GetParentResourceName()}/giveWeapon`, {
        method:"POST",
        body:JSON.stringify({weapon: hash})
    });
}

document.addEventListener("keydown", e => {
    if(e.key === "Escape") {
        fetch(`https://${GetParentResourceName()}/close`, {method:"POST"});
        document.body.style.display = "none";
    }
});






function equipWeapon(spawnName) {
    fetch(`https://${GetParentResourceName()}/giveWeapon`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ weapon: spawnName })
    });
}

