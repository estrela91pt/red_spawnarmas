local menuOpen = false

-- abrir menu por tecla (F6 exemplo)
CreateThread(function()
    while true do
        Wait(0)
        if IsControlJustPressed(0, 170) then -- F3
            ToggleMenu()
        end
    end
end)

function ToggleMenu()
    menuOpen = not menuOpen
    SetNuiFocus(menuOpen, menuOpen)
    SendNUIMessage({
        action = menuOpen and "open" or "close"
    })
end

RegisterNUICallback("close", function(_, cb)
    ToggleMenu()
    cb({})
end)

RegisterNUICallback("giveWeapon", function(data, cb)
    TriggerServerEvent("qbx_spawnarmas:giveWeapon", data.weapon)
    cb({})
end)

-- RegisterNetEvent("qbx_spawnarmas:clientGive", function(weapon)
--     GiveWeaponToPed(PlayerPedId(), joaat(weapon), 250, false, true)
-- end)

