import {
  Avatar,
  Box,
  Card,
  CardActionArea,
  CardContent,
  Grid,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutlined";
import { useNavigate } from "react-router";
import { formatDate, getType } from "../activityTypes";

export const ActivityList = ({ activities, onDelete }) => {
  const navigate = useNavigate();

  return (
    <Grid container spacing={2}>
      {activities.map((activity) => {
        const { label, Icon, color } = getType(activity.type);
        return (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={activity.id}>
            <Card
              sx={{ position: "relative", borderTop: `4px solid ${color}` }}
            >
              <CardActionArea
                onClick={() => navigate(`/activities/${activity.id}`)}
              >
                <CardContent>
                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ alignItems: "center", mb: 2, pr: 4 }}
                  >
                    <Avatar sx={{ bgcolor: color }}>
                      <Icon />
                    </Avatar>
                    <Box>
                      <Typography variant="h6">{label}</Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(activity)}
                      </Typography>
                    </Box>
                  </Stack>
                  <Stack direction="row" spacing={4}>
                    <Box>
                      <Typography variant="h5">{activity.duration}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        minutes
                      </Typography>
                    </Box>
                    <Box>
                      <Typography variant="h5">
                        {activity.caloriesBurned}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        kcal
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </CardActionArea>
              <Tooltip title="Delete">
                <IconButton
                  aria-label={`Delete ${label}`}
                  onClick={() => onDelete(activity)}
                  sx={{ position: "absolute", top: 12, right: 8 }}
                >
                  <DeleteOutlineIcon />
                </IconButton>
              </Tooltip>
            </Card>
          </Grid>
        );
      })}
    </Grid>
  );
};
