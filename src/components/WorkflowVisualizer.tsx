import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowDown, ArrowRight, Clock, Check, X, Mail, MessageCircle, Smartphone } from "lucide-react";

const WorkflowNode = ({ 
  title, 
  description, 
  type = "default", 
  channels = [], 
  timing = "",
  className = "" 
}: {
  title: string;
  description: string;
  type?: "start" | "decision" | "action" | "success" | "end" | "default";
  channels?: string[];
  timing?: string;
  className?: string;
}) => {
  const getTypeStyles = () => {
    switch (type) {
      case "start":
        return "border-primary bg-primary/5";
      case "decision":
        return "border-warning bg-warning/5 rounded-xl";
      case "action":
        return "border-accent bg-accent/5";
      case "success":
        return "border-success bg-success/5";
      case "end":
        return "border-destructive bg-destructive/5";
      default:
        return "border-border";
    }
  };

  const getChannelIcon = (channel: string) => {
    switch (channel.toLowerCase()) {
      case "whatsapp":
        return <MessageCircle className="w-4 h-4 text-whatsapp" />;
      case "sms":
        return <Smartphone className="w-4 h-4 text-sms" />;
      case "email":
        return <Mail className="w-4 h-4 text-email" />;
      default:
        return null;
    }
  };

  return (
    <Card className={`w-80 ${getTypeStyles()} ${className}`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">{title}</CardTitle>
          {timing && (
            <Badge variant="outline" className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {timing}
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground mb-3">{description}</p>
        {channels.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {channels.map((channel) => (
              <Badge key={channel} variant="secondary" className="flex items-center gap-1">
                {getChannelIcon(channel)}
                {channel}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const FlowConnector = ({ direction = "down", label = "" }: { direction?: "down" | "right"; label?: string }) => (
  <div className="flex flex-col items-center my-4">
    {label && <Badge variant="outline" className="mb-2">{label}</Badge>}
    {direction === "down" ? (
      <ArrowDown className="w-6 h-6 text-muted-foreground" />
    ) : (
      <ArrowRight className="w-6 h-6 text-muted-foreground" />
    )}
  </div>
);

const DecisionBranch = ({ 
  condition, 
  yesPath, 
  noPath 
}: { 
  condition: string; 
  yesPath: React.ReactNode; 
  noPath: React.ReactNode; 
}) => (
  <div className="flex flex-col items-center">
    <div className="flex justify-center items-center gap-8 my-6">
      <div className="flex flex-col items-center">
        <Badge className="bg-success text-success-foreground mb-2 flex items-center gap-1">
          <Check className="w-3 h-3" />
          Yes
        </Badge>
        {yesPath}
      </div>
      <div className="flex flex-col items-center">
        <Badge className="bg-destructive text-destructive-foreground mb-2 flex items-center gap-1">
          <X className="w-3 h-3" />
          No
        </Badge>
        {noPath}
      </div>
    </div>
  </div>
);

export const WorkflowVisualizer = () => {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Omnichannel Lead Nurturing Workflow</h1>
          <p className="text-xl text-muted-foreground">
            Visual flowchart for users who signed up but haven't completed their profile
          </p>
        </div>

        <div className="flex flex-col items-center space-y-6">
          {/* Start */}
          <WorkflowNode
            title="User Signs Up"
            description="New user registration completed"
            type="start"
          />

          <FlowConnector />

          {/* Day 0 Welcome */}
          <WorkflowNode
            title="Day 0: Welcome Messages"
            description="Send simultaneous welcome messages across all channels"
            type="action"
            channels={["WhatsApp", "SMS", "Email"]}
            timing="Immediate"
          />

          <FlowConnector label="Wait 24 hours" />

          {/* Day 1 Check */}
          <WorkflowNode
            title="Day 1: Profile Check"
            description="Check if user has completed their profile"
            type="decision"
            timing="Day 1"
          />

          <DecisionBranch
            condition="Profile Complete?"
            yesPath={
              <div className="flex flex-col items-center">
                <WorkflowNode
                  title="Send Congratulations"
                  description="Profile completed successfully"
                  type="success"
                />
                <FlowConnector />
                <WorkflowNode
                  title="Exit Workflow ✅"
                  description="User journey completed"
                  type="success"
                />
              </div>
            }
            noPath={
              <div className="flex flex-col items-center">
                <WorkflowNode
                  title="Enter Reminder Loop"
                  description="Begin 3-day reminder sequence"
                  type="action"
                />
                <FlowConnector />
                
                {/* Reminder Loop */}
                <div className="border-2 border-dashed border-muted p-6 rounded-lg bg-muted/5">
                  <Badge className="mb-4">Days 1-3: Reminder Loop</Badge>
                  
                  <WorkflowNode
                    title="Send WhatsApp Reminder"
                    description="Primary reminder via WhatsApp"
                    type="action"
                    channels={["WhatsApp"]}
                    className="mb-4"
                  />

                  <WorkflowNode
                    title="Check Delivery Status"
                    description="Verify if WhatsApp message was delivered"
                    type="decision"
                    className="mb-4"
                  />

                  <div className="flex justify-center items-start gap-6 mb-4">
                    <div className="flex flex-col items-center">
                      <Badge className="bg-success text-success-foreground mb-2">Delivered</Badge>
                      <WorkflowNode
                        title="Wait 24 Hours"
                        description="Wait before next check"
                        timing="24h"
                        className="scale-90"
                      />
                    </div>
                    <div className="flex flex-col items-center">
                      <Badge className="bg-warning text-warning-foreground mb-2">Failed</Badge>
                      <WorkflowNode
                        title="Send SMS Backup"
                        description="Immediate SMS fallback"
                        channels={["SMS"]}
                        timing="Immediate"
                        className="scale-90"
                      />
                    </div>
                  </div>

                  <WorkflowNode
                    title="Check Profile Again"
                    description="Daily profile completion check"
                    type="decision"
                    className="mb-4"
                  />

                  <Badge variant="outline">Repeat for 3 days maximum</Badge>
                </div>

                <FlowConnector label="After 3 days" />

                <WorkflowNode
                  title="Final Email Reminder"
                  description="Last attempt via email"
                  type="action"
                  channels={["Email"]}
                  timing="After Day 3"
                />

                <FlowConnector />

                <WorkflowNode
                  title="End Workflow"
                  description="Nurturing sequence completed"
                  type="end"
                />
              </div>
            }
          />
        </div>

        {/* Legend */}
        <div className="mt-16 p-6 bg-muted/20 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Workflow Legend</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary/20 border border-primary rounded"></div>
              <span className="text-sm">Start Point</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-warning/20 border border-warning rounded-xl"></div>
              <span className="text-sm">Decision</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-success/20 border border-success rounded"></div>
              <span className="text-sm">Success</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-destructive/20 border border-destructive rounded"></div>
              <span className="text-sm">End Point</span>
            </div>
          </div>
          <div className="flex items-center gap-6 mt-4">
            <div className="flex items-center gap-2">
              <MessageCircle className="w-4 h-4 text-whatsapp" />
              <span className="text-sm">WhatsApp</span>
            </div>
            <div className="flex items-center gap-2">
              <Smartphone className="w-4 h-4 text-sms" />
              <span className="text-sm">SMS</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-email" />
              <span className="text-sm">Email</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};