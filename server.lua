RegisterNetEvent("qbx_spawnarmas:giveWeapon", function(weapon)
    local src = source
    local Player = exports.qbx_core:GetPlayer(src)

    if not Player then return end

    -- Adiciona a arma ao inventário
    exports.ox_inventory:AddItem(src, weapon, 1)

    -- Notificação bonita
    TriggerClientEvent('ox_lib:notify', src, {
        description = 'Recebeste uma arma: ' .. weapon,
        type = 'success'
    })
end)

-- Server-side (server.lua)

-- server.lua

-- Espera o QBCore estar carregado
local QBCore
Citizen.CreateThread(function()
    while QBCore == nil do
        Wait(100)
        if exports['qb-core'] then
            QBCore = exports['qb-core']:GetCoreObject()
        end
    end
end)


-- server.lua

local QBCore
Citizen.CreateThread(function()
    while QBCore == nil do
        Wait(100)
        if exports['qb-core'] then
            QBCore = exports['qb-core']:GetCoreObject()
        end
    end
end)

RegisterCommand("limparinv", function(source, args, rawCommand)
    if not QBCore then return end
    local Player = QBCore.Functions.GetPlayer(source)
    if not Player then return end

    -- === Limpar inventário com ClearInventory ===
    -- usa o source (player id) como inv e owner
    exports.ox_inventory:ClearInventory(source, nil)

    -- === Limpar dinheiro do jogador ===
    local moneyTypes = {"cash", "bank", "crypto"}
    for _, m in ipairs(moneyTypes) do
        local amt = Player.PlayerData.money[m] or 0
        if amt > 0 then
            Player.Functions.RemoveMoney(m, amt, "limpar-inv")
        end
    end

    -- Notificação ao jogador
    TriggerClientEvent('QBCore:Notify', source, "Inventário, armas e dinheiro limpos!", "success")
end, false)


-- RegisterNetEvent("qbx_spawnarmas:giveWeapon", function(weapon)
--     local src = source
--     TriggerClientEvent("qbx_spawnarmas:clientGive", src, weapon)
-- end)
