// Nakama Server Runtime - Tic Tac Toe

function InitModule(ctx: any, logger: any, nk: any, initializer: any) {
    logger.info('Tic Tac Toe module loaded');
    
    // Register RPC functions here
    // initializer.registerRpc('rpc_id', rpcFunction);
    
    // Register match handler here
    // initializer.registerMatch('tictactoe', {
    //     matchInit,
    //     matchJoinAttempt,
    //     matchJoin,
    //     matchLeave,
    //     matchLoop,
    //     matchTerminate,
    // });
}

// Required: Nakama looks for InitModule as the entry point
// @ts-ignore
!InitModule && InitModule.bind(null);
