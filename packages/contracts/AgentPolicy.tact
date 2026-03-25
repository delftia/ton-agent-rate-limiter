import "@stdlib/deploy";

message RegisterBreach {
    caller: Address;
}

message ResetPolicy {
    caller: Address;
}

contract AgentPolicy with Deployable {
    owner: Address;
    agent: Address;
    breachCount: Int as uint32;
    cooldownUntil: Int as uint64;
    cooldownSeconds: Int as uint32;
    threshold: Int as uint16;

    init(owner: Address, agent: Address, cooldownSeconds: Int, threshold: Int) {
        self.owner = owner;
        self.agent = agent;
        self.breachCount = 0;
        self.cooldownUntil = 0;
        self.cooldownSeconds = cooldownSeconds;
        self.threshold = threshold;
    }

    receive(msg: RegisterBreach) {
        require(sender() == self.owner, "UNAUTHORIZED");
        self.breachCount = self.breachCount + 1;
        if (self.breachCount >= self.threshold) {
            self.cooldownUntil = now() + self.cooldownSeconds;
        }
    }

    receive(msg: ResetPolicy) {
        require(sender() == self.owner, "UNAUTHORIZED");
        self.breachCount = 0;
        self.cooldownUntil = 0;
    }

    get fun getBreachCount(): Int { return self.breachCount; }
    get fun getCooldownUntil(): Int { return self.cooldownUntil; }
    get fun isBlocked(): Bool { return now() < self.cooldownUntil; }
}
