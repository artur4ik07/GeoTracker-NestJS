/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 7.0, "minX": 0.0, "maxY": 1110.0, "series": [{"data": [[0.0, 7.0], [0.1, 43.0], [0.2, 48.0], [0.3, 55.0], [0.4, 60.0], [0.5, 64.0], [0.6, 69.0], [0.7, 71.0], [0.8, 75.0], [0.9, 81.0], [1.0, 87.0], [1.1, 90.0], [1.2, 98.0], [1.3, 103.0], [1.4, 108.0], [1.5, 113.0], [1.6, 117.0], [1.7, 122.0], [1.8, 128.0], [1.9, 134.0], [2.0, 139.0], [2.1, 147.0], [2.2, 152.0], [2.3, 161.0], [2.4, 168.0], [2.5, 176.0], [2.6, 185.0], [2.7, 192.0], [2.8, 199.0], [2.9, 202.0], [3.0, 204.0], [3.1, 210.0], [3.2, 213.0], [3.3, 217.0], [3.4, 222.0], [3.5, 226.0], [3.6, 229.0], [3.7, 232.0], [3.8, 236.0], [3.9, 242.0], [4.0, 251.0], [4.1, 255.0], [4.2, 261.0], [4.3, 265.0], [4.4, 270.0], [4.5, 275.0], [4.6, 281.0], [4.7, 283.0], [4.8, 291.0], [4.9, 298.0], [5.0, 304.0], [5.1, 307.0], [5.2, 310.0], [5.3, 313.0], [5.4, 315.0], [5.5, 317.0], [5.6, 319.0], [5.7, 320.0], [5.8, 321.0], [5.9, 323.0], [6.0, 324.0], [6.1, 325.0], [6.2, 326.0], [6.3, 327.0], [6.4, 327.0], [6.5, 328.0], [6.6, 328.0], [6.7, 329.0], [6.8, 329.0], [6.9, 329.0], [7.0, 330.0], [7.1, 331.0], [7.2, 331.0], [7.3, 332.0], [7.4, 332.0], [7.5, 333.0], [7.6, 333.0], [7.7, 334.0], [7.8, 334.0], [7.9, 335.0], [8.0, 335.0], [8.1, 336.0], [8.2, 336.0], [8.3, 337.0], [8.4, 337.0], [8.5, 338.0], [8.6, 338.0], [8.7, 339.0], [8.8, 339.0], [8.9, 339.0], [9.0, 340.0], [9.1, 340.0], [9.2, 340.0], [9.3, 341.0], [9.4, 341.0], [9.5, 342.0], [9.6, 342.0], [9.7, 343.0], [9.8, 343.0], [9.9, 343.0], [10.0, 343.0], [10.1, 344.0], [10.2, 344.0], [10.3, 344.0], [10.4, 345.0], [10.5, 345.0], [10.6, 345.0], [10.7, 346.0], [10.8, 346.0], [10.9, 347.0], [11.0, 347.0], [11.1, 347.0], [11.2, 347.0], [11.3, 348.0], [11.4, 348.0], [11.5, 348.0], [11.6, 349.0], [11.7, 349.0], [11.8, 349.0], [11.9, 350.0], [12.0, 350.0], [12.1, 350.0], [12.2, 350.0], [12.3, 350.0], [12.4, 351.0], [12.5, 351.0], [12.6, 351.0], [12.7, 351.0], [12.8, 352.0], [12.9, 352.0], [13.0, 352.0], [13.1, 352.0], [13.2, 353.0], [13.3, 353.0], [13.4, 353.0], [13.5, 353.0], [13.6, 354.0], [13.7, 354.0], [13.8, 354.0], [13.9, 354.0], [14.0, 355.0], [14.1, 355.0], [14.2, 355.0], [14.3, 355.0], [14.4, 356.0], [14.5, 356.0], [14.6, 356.0], [14.7, 356.0], [14.8, 357.0], [14.9, 357.0], [15.0, 357.0], [15.1, 357.0], [15.2, 357.0], [15.3, 358.0], [15.4, 358.0], [15.5, 358.0], [15.6, 358.0], [15.7, 358.0], [15.8, 359.0], [15.9, 359.0], [16.0, 359.0], [16.1, 359.0], [16.2, 359.0], [16.3, 360.0], [16.4, 360.0], [16.5, 360.0], [16.6, 360.0], [16.7, 360.0], [16.8, 361.0], [16.9, 361.0], [17.0, 361.0], [17.1, 361.0], [17.2, 361.0], [17.3, 362.0], [17.4, 362.0], [17.5, 362.0], [17.6, 362.0], [17.7, 362.0], [17.8, 363.0], [17.9, 363.0], [18.0, 363.0], [18.1, 363.0], [18.2, 363.0], [18.3, 364.0], [18.4, 364.0], [18.5, 364.0], [18.6, 364.0], [18.7, 364.0], [18.8, 365.0], [18.9, 365.0], [19.0, 365.0], [19.1, 365.0], [19.2, 365.0], [19.3, 366.0], [19.4, 366.0], [19.5, 366.0], [19.6, 366.0], [19.7, 366.0], [19.8, 366.0], [19.9, 366.0], [20.0, 367.0], [20.1, 367.0], [20.2, 367.0], [20.3, 367.0], [20.4, 367.0], [20.5, 367.0], [20.6, 368.0], [20.7, 368.0], [20.8, 368.0], [20.9, 368.0], [21.0, 368.0], [21.1, 368.0], [21.2, 368.0], [21.3, 368.0], [21.4, 369.0], [21.5, 369.0], [21.6, 369.0], [21.7, 369.0], [21.8, 369.0], [21.9, 369.0], [22.0, 370.0], [22.1, 370.0], [22.2, 370.0], [22.3, 370.0], [22.4, 371.0], [22.5, 371.0], [22.6, 371.0], [22.7, 371.0], [22.8, 371.0], [22.9, 371.0], [23.0, 372.0], [23.1, 372.0], [23.2, 372.0], [23.3, 372.0], [23.4, 372.0], [23.5, 372.0], [23.6, 372.0], [23.7, 373.0], [23.8, 373.0], [23.9, 373.0], [24.0, 373.0], [24.1, 373.0], [24.2, 374.0], [24.3, 374.0], [24.4, 374.0], [24.5, 374.0], [24.6, 374.0], [24.7, 374.0], [24.8, 374.0], [24.9, 375.0], [25.0, 375.0], [25.1, 375.0], [25.2, 375.0], [25.3, 375.0], [25.4, 375.0], [25.5, 375.0], [25.6, 376.0], [25.7, 376.0], [25.8, 376.0], [25.9, 376.0], [26.0, 376.0], [26.1, 376.0], [26.2, 376.0], [26.3, 376.0], [26.4, 377.0], [26.5, 377.0], [26.6, 377.0], [26.7, 377.0], [26.8, 377.0], [26.9, 377.0], [27.0, 377.0], [27.1, 378.0], [27.2, 378.0], [27.3, 378.0], [27.4, 378.0], [27.5, 378.0], [27.6, 378.0], [27.7, 378.0], [27.8, 379.0], [27.9, 379.0], [28.0, 379.0], [28.1, 379.0], [28.2, 379.0], [28.3, 379.0], [28.4, 380.0], [28.5, 380.0], [28.6, 380.0], [28.7, 380.0], [28.8, 380.0], [28.9, 380.0], [29.0, 381.0], [29.1, 381.0], [29.2, 381.0], [29.3, 381.0], [29.4, 381.0], [29.5, 382.0], [29.6, 382.0], [29.7, 382.0], [29.8, 382.0], [29.9, 382.0], [30.0, 382.0], [30.1, 383.0], [30.2, 383.0], [30.3, 383.0], [30.4, 383.0], [30.5, 383.0], [30.6, 383.0], [30.7, 384.0], [30.8, 384.0], [30.9, 384.0], [31.0, 384.0], [31.1, 384.0], [31.2, 385.0], [31.3, 385.0], [31.4, 385.0], [31.5, 385.0], [31.6, 385.0], [31.7, 386.0], [31.8, 386.0], [31.9, 386.0], [32.0, 386.0], [32.1, 386.0], [32.2, 387.0], [32.3, 387.0], [32.4, 387.0], [32.5, 387.0], [32.6, 387.0], [32.7, 388.0], [32.8, 388.0], [32.9, 388.0], [33.0, 388.0], [33.1, 388.0], [33.2, 389.0], [33.3, 389.0], [33.4, 389.0], [33.5, 389.0], [33.6, 389.0], [33.7, 389.0], [33.8, 390.0], [33.9, 390.0], [34.0, 390.0], [34.1, 390.0], [34.2, 391.0], [34.3, 391.0], [34.4, 391.0], [34.5, 391.0], [34.6, 391.0], [34.7, 392.0], [34.8, 392.0], [34.9, 392.0], [35.0, 392.0], [35.1, 392.0], [35.2, 393.0], [35.3, 393.0], [35.4, 393.0], [35.5, 393.0], [35.6, 393.0], [35.7, 394.0], [35.8, 394.0], [35.9, 394.0], [36.0, 394.0], [36.1, 395.0], [36.2, 395.0], [36.3, 395.0], [36.4, 395.0], [36.5, 396.0], [36.6, 396.0], [36.7, 396.0], [36.8, 396.0], [36.9, 397.0], [37.0, 397.0], [37.1, 397.0], [37.2, 397.0], [37.3, 397.0], [37.4, 398.0], [37.5, 398.0], [37.6, 398.0], [37.7, 398.0], [37.8, 398.0], [37.9, 399.0], [38.0, 399.0], [38.1, 399.0], [38.2, 399.0], [38.3, 399.0], [38.4, 400.0], [38.5, 400.0], [38.6, 400.0], [38.7, 400.0], [38.8, 401.0], [38.9, 401.0], [39.0, 401.0], [39.1, 401.0], [39.2, 402.0], [39.3, 402.0], [39.4, 402.0], [39.5, 402.0], [39.6, 402.0], [39.7, 403.0], [39.8, 403.0], [39.9, 403.0], [40.0, 403.0], [40.1, 403.0], [40.2, 404.0], [40.3, 404.0], [40.4, 404.0], [40.5, 404.0], [40.6, 404.0], [40.7, 405.0], [40.8, 405.0], [40.9, 405.0], [41.0, 405.0], [41.1, 405.0], [41.2, 406.0], [41.3, 406.0], [41.4, 406.0], [41.5, 406.0], [41.6, 406.0], [41.7, 407.0], [41.8, 407.0], [41.9, 407.0], [42.0, 407.0], [42.1, 407.0], [42.2, 408.0], [42.3, 408.0], [42.4, 408.0], [42.5, 408.0], [42.6, 408.0], [42.7, 409.0], [42.8, 409.0], [42.9, 409.0], [43.0, 409.0], [43.1, 409.0], [43.2, 409.0], [43.3, 409.0], [43.4, 410.0], [43.5, 410.0], [43.6, 410.0], [43.7, 410.0], [43.8, 410.0], [43.9, 410.0], [44.0, 411.0], [44.1, 411.0], [44.2, 411.0], [44.3, 411.0], [44.4, 412.0], [44.5, 412.0], [44.6, 412.0], [44.7, 412.0], [44.8, 412.0], [44.9, 412.0], [45.0, 413.0], [45.1, 413.0], [45.2, 413.0], [45.3, 413.0], [45.4, 414.0], [45.5, 414.0], [45.6, 414.0], [45.7, 414.0], [45.8, 414.0], [45.9, 415.0], [46.0, 415.0], [46.1, 415.0], [46.2, 415.0], [46.3, 416.0], [46.4, 416.0], [46.5, 416.0], [46.6, 416.0], [46.7, 417.0], [46.8, 417.0], [46.9, 417.0], [47.0, 417.0], [47.1, 418.0], [47.2, 418.0], [47.3, 418.0], [47.4, 418.0], [47.5, 419.0], [47.6, 419.0], [47.7, 419.0], [47.8, 419.0], [47.9, 420.0], [48.0, 420.0], [48.1, 420.0], [48.2, 421.0], [48.3, 421.0], [48.4, 421.0], [48.5, 421.0], [48.6, 422.0], [48.7, 422.0], [48.8, 422.0], [48.9, 422.0], [49.0, 423.0], [49.1, 423.0], [49.2, 423.0], [49.3, 424.0], [49.4, 424.0], [49.5, 424.0], [49.6, 425.0], [49.7, 425.0], [49.8, 425.0], [49.9, 426.0], [50.0, 426.0], [50.1, 426.0], [50.2, 427.0], [50.3, 427.0], [50.4, 428.0], [50.5, 428.0], [50.6, 428.0], [50.7, 429.0], [50.8, 429.0], [50.9, 429.0], [51.0, 430.0], [51.1, 430.0], [51.2, 430.0], [51.3, 431.0], [51.4, 431.0], [51.5, 431.0], [51.6, 432.0], [51.7, 432.0], [51.8, 433.0], [51.9, 433.0], [52.0, 433.0], [52.1, 434.0], [52.2, 434.0], [52.3, 434.0], [52.4, 435.0], [52.5, 435.0], [52.6, 435.0], [52.7, 436.0], [52.8, 436.0], [52.9, 437.0], [53.0, 437.0], [53.1, 437.0], [53.2, 438.0], [53.3, 438.0], [53.4, 438.0], [53.5, 439.0], [53.6, 439.0], [53.7, 439.0], [53.8, 439.0], [53.9, 440.0], [54.0, 440.0], [54.1, 440.0], [54.2, 441.0], [54.3, 441.0], [54.4, 441.0], [54.5, 442.0], [54.6, 442.0], [54.7, 443.0], [54.8, 443.0], [54.9, 443.0], [55.0, 443.0], [55.1, 444.0], [55.2, 444.0], [55.3, 445.0], [55.4, 445.0], [55.5, 445.0], [55.6, 446.0], [55.7, 446.0], [55.8, 447.0], [55.9, 447.0], [56.0, 447.0], [56.1, 448.0], [56.2, 448.0], [56.3, 448.0], [56.4, 449.0], [56.5, 449.0], [56.6, 449.0], [56.7, 449.0], [56.8, 450.0], [56.9, 450.0], [57.0, 450.0], [57.1, 451.0], [57.2, 451.0], [57.3, 451.0], [57.4, 451.0], [57.5, 452.0], [57.6, 452.0], [57.7, 452.0], [57.8, 452.0], [57.9, 453.0], [58.0, 453.0], [58.1, 453.0], [58.2, 454.0], [58.3, 454.0], [58.4, 454.0], [58.5, 455.0], [58.6, 455.0], [58.7, 455.0], [58.8, 456.0], [58.9, 456.0], [59.0, 456.0], [59.1, 456.0], [59.2, 457.0], [59.3, 457.0], [59.4, 458.0], [59.5, 458.0], [59.6, 458.0], [59.7, 458.0], [59.8, 459.0], [59.9, 459.0], [60.0, 459.0], [60.1, 459.0], [60.2, 460.0], [60.3, 460.0], [60.4, 460.0], [60.5, 461.0], [60.6, 461.0], [60.7, 461.0], [60.8, 462.0], [60.9, 462.0], [61.0, 462.0], [61.1, 462.0], [61.2, 463.0], [61.3, 463.0], [61.4, 463.0], [61.5, 464.0], [61.6, 464.0], [61.7, 464.0], [61.8, 465.0], [61.9, 465.0], [62.0, 466.0], [62.1, 466.0], [62.2, 466.0], [62.3, 467.0], [62.4, 467.0], [62.5, 467.0], [62.6, 468.0], [62.7, 468.0], [62.8, 468.0], [62.9, 469.0], [63.0, 469.0], [63.1, 469.0], [63.2, 470.0], [63.3, 470.0], [63.4, 470.0], [63.5, 471.0], [63.6, 471.0], [63.7, 472.0], [63.8, 472.0], [63.9, 472.0], [64.0, 472.0], [64.1, 473.0], [64.2, 473.0], [64.3, 473.0], [64.4, 473.0], [64.5, 474.0], [64.6, 474.0], [64.7, 474.0], [64.8, 475.0], [64.9, 475.0], [65.0, 476.0], [65.1, 476.0], [65.2, 476.0], [65.3, 476.0], [65.4, 477.0], [65.5, 477.0], [65.6, 477.0], [65.7, 477.0], [65.8, 478.0], [65.9, 478.0], [66.0, 479.0], [66.1, 479.0], [66.2, 479.0], [66.3, 479.0], [66.4, 480.0], [66.5, 480.0], [66.6, 481.0], [66.7, 481.0], [66.8, 481.0], [66.9, 481.0], [67.0, 482.0], [67.1, 482.0], [67.2, 483.0], [67.3, 483.0], [67.4, 483.0], [67.5, 483.0], [67.6, 484.0], [67.7, 484.0], [67.8, 485.0], [67.9, 485.0], [68.0, 485.0], [68.1, 486.0], [68.2, 486.0], [68.3, 486.0], [68.4, 486.0], [68.5, 487.0], [68.6, 487.0], [68.7, 487.0], [68.8, 488.0], [68.9, 488.0], [69.0, 488.0], [69.1, 488.0], [69.2, 489.0], [69.3, 489.0], [69.4, 489.0], [69.5, 490.0], [69.6, 490.0], [69.7, 490.0], [69.8, 490.0], [69.9, 491.0], [70.0, 491.0], [70.1, 491.0], [70.2, 492.0], [70.3, 492.0], [70.4, 492.0], [70.5, 493.0], [70.6, 493.0], [70.7, 493.0], [70.8, 494.0], [70.9, 495.0], [71.0, 495.0], [71.1, 495.0], [71.2, 496.0], [71.3, 496.0], [71.4, 496.0], [71.5, 497.0], [71.6, 497.0], [71.7, 497.0], [71.8, 498.0], [71.9, 498.0], [72.0, 499.0], [72.1, 499.0], [72.2, 499.0], [72.3, 500.0], [72.4, 500.0], [72.5, 500.0], [72.6, 501.0], [72.7, 501.0], [72.8, 501.0], [72.9, 502.0], [73.0, 502.0], [73.1, 502.0], [73.2, 503.0], [73.3, 503.0], [73.4, 503.0], [73.5, 504.0], [73.6, 504.0], [73.7, 504.0], [73.8, 505.0], [73.9, 505.0], [74.0, 506.0], [74.1, 506.0], [74.2, 506.0], [74.3, 507.0], [74.4, 507.0], [74.5, 507.0], [74.6, 508.0], [74.7, 508.0], [74.8, 509.0], [74.9, 509.0], [75.0, 509.0], [75.1, 509.0], [75.2, 510.0], [75.3, 510.0], [75.4, 510.0], [75.5, 511.0], [75.6, 511.0], [75.7, 512.0], [75.8, 512.0], [75.9, 512.0], [76.0, 513.0], [76.1, 513.0], [76.2, 513.0], [76.3, 514.0], [76.4, 514.0], [76.5, 514.0], [76.6, 515.0], [76.7, 515.0], [76.8, 515.0], [76.9, 516.0], [77.0, 516.0], [77.1, 516.0], [77.2, 517.0], [77.3, 517.0], [77.4, 517.0], [77.5, 518.0], [77.6, 518.0], [77.7, 518.0], [77.8, 519.0], [77.9, 519.0], [78.0, 519.0], [78.1, 520.0], [78.2, 520.0], [78.3, 520.0], [78.4, 521.0], [78.5, 521.0], [78.6, 521.0], [78.7, 522.0], [78.8, 522.0], [78.9, 523.0], [79.0, 523.0], [79.1, 523.0], [79.2, 524.0], [79.3, 524.0], [79.4, 524.0], [79.5, 525.0], [79.6, 525.0], [79.7, 526.0], [79.8, 526.0], [79.9, 527.0], [80.0, 527.0], [80.1, 527.0], [80.2, 528.0], [80.3, 528.0], [80.4, 528.0], [80.5, 529.0], [80.6, 529.0], [80.7, 530.0], [80.8, 530.0], [80.9, 531.0], [81.0, 531.0], [81.1, 531.0], [81.2, 532.0], [81.3, 532.0], [81.4, 533.0], [81.5, 533.0], [81.6, 534.0], [81.7, 534.0], [81.8, 535.0], [81.9, 535.0], [82.0, 535.0], [82.1, 536.0], [82.2, 536.0], [82.3, 536.0], [82.4, 537.0], [82.5, 538.0], [82.6, 539.0], [82.7, 539.0], [82.8, 540.0], [82.9, 540.0], [83.0, 541.0], [83.1, 541.0], [83.2, 542.0], [83.3, 542.0], [83.4, 543.0], [83.5, 543.0], [83.6, 544.0], [83.7, 544.0], [83.8, 545.0], [83.9, 545.0], [84.0, 546.0], [84.1, 546.0], [84.2, 547.0], [84.3, 547.0], [84.4, 548.0], [84.5, 548.0], [84.6, 549.0], [84.7, 549.0], [84.8, 550.0], [84.9, 551.0], [85.0, 552.0], [85.1, 552.0], [85.2, 553.0], [85.3, 554.0], [85.4, 555.0], [85.5, 556.0], [85.6, 557.0], [85.7, 557.0], [85.8, 558.0], [85.9, 559.0], [86.0, 560.0], [86.1, 562.0], [86.2, 562.0], [86.3, 563.0], [86.4, 564.0], [86.5, 565.0], [86.6, 566.0], [86.7, 567.0], [86.8, 568.0], [86.9, 569.0], [87.0, 570.0], [87.1, 571.0], [87.2, 572.0], [87.3, 573.0], [87.4, 574.0], [87.5, 575.0], [87.6, 576.0], [87.7, 577.0], [87.8, 578.0], [87.9, 578.0], [88.0, 580.0], [88.1, 581.0], [88.2, 581.0], [88.3, 582.0], [88.4, 583.0], [88.5, 584.0], [88.6, 585.0], [88.7, 586.0], [88.8, 587.0], [88.9, 589.0], [89.0, 590.0], [89.1, 590.0], [89.2, 592.0], [89.3, 593.0], [89.4, 594.0], [89.5, 595.0], [89.6, 597.0], [89.7, 597.0], [89.8, 598.0], [89.9, 599.0], [90.0, 600.0], [90.1, 602.0], [90.2, 603.0], [90.3, 604.0], [90.4, 605.0], [90.5, 607.0], [90.6, 608.0], [90.7, 609.0], [90.8, 610.0], [90.9, 612.0], [91.0, 613.0], [91.1, 613.0], [91.2, 615.0], [91.3, 616.0], [91.4, 617.0], [91.5, 617.0], [91.6, 618.0], [91.7, 619.0], [91.8, 620.0], [91.9, 621.0], [92.0, 622.0], [92.1, 624.0], [92.2, 625.0], [92.3, 627.0], [92.4, 628.0], [92.5, 629.0], [92.6, 631.0], [92.7, 632.0], [92.8, 634.0], [92.9, 636.0], [93.0, 637.0], [93.1, 639.0], [93.2, 640.0], [93.3, 642.0], [93.4, 644.0], [93.5, 646.0], [93.6, 648.0], [93.7, 650.0], [93.8, 653.0], [93.9, 654.0], [94.0, 659.0], [94.1, 662.0], [94.2, 665.0], [94.3, 667.0], [94.4, 670.0], [94.5, 672.0], [94.6, 674.0], [94.7, 676.0], [94.8, 678.0], [94.9, 680.0], [95.0, 682.0], [95.1, 683.0], [95.2, 685.0], [95.3, 687.0], [95.4, 689.0], [95.5, 691.0], [95.6, 692.0], [95.7, 693.0], [95.8, 694.0], [95.9, 697.0], [96.0, 698.0], [96.1, 701.0], [96.2, 704.0], [96.3, 708.0], [96.4, 711.0], [96.5, 713.0], [96.6, 719.0], [96.7, 724.0], [96.8, 727.0], [96.9, 730.0], [97.0, 733.0], [97.1, 735.0], [97.2, 739.0], [97.3, 740.0], [97.4, 743.0], [97.5, 746.0], [97.6, 748.0], [97.7, 750.0], [97.8, 752.0], [97.9, 755.0], [98.0, 758.0], [98.1, 761.0], [98.2, 764.0], [98.3, 768.0], [98.4, 770.0], [98.5, 773.0], [98.6, 777.0], [98.7, 779.0], [98.8, 782.0], [98.9, 785.0], [99.0, 789.0], [99.1, 794.0], [99.2, 797.0], [99.3, 799.0], [99.4, 802.0], [99.5, 809.0], [99.6, 820.0], [99.7, 830.0], [99.8, 835.0], [99.9, 849.0], [100.0, 1110.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 4376.0, "series": [{"data": [[0.0, 158.0], [1100.0, 1.0], [600.0, 793.0], [300.0, 4309.0], [700.0, 421.0], [400.0, 4376.0], [100.0, 206.0], [200.0, 269.0], [800.0, 80.0], [900.0, 6.0], [500.0, 2277.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1100.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 3544.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 9352.0, "series": [{"data": [[0.0, 9352.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 3544.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 1.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 17.525531914893612, "minX": 1.79685354E12, "maxY": 49.79735318444997, "series": [{"data": [[1.79685366E12, 49.79735318444997], [1.7968536E12, 49.175050932455704], [1.79685354E12, 17.525531914893612]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685366E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 80.6764705882353, "minX": 1.0, "maxY": 534.869565217391, "series": [{"data": [[2.0, 456.0], [3.0, 465.0], [4.0, 490.0], [5.0, 501.0], [6.0, 515.0], [7.0, 378.6666666666667], [8.0, 274.1333333333333], [9.0, 100.33333333333333], [10.0, 84.00000000000003], [11.0, 80.6764705882353], [12.0, 88.19354838709677], [13.0, 138.73684210526318], [14.0, 157.2608695652174], [15.0, 123.46153846153845], [16.0, 134.07407407407408], [17.0, 151.60869565217396], [18.0, 138.8], [19.0, 175.85], [20.0, 266.0], [21.0, 261.11111111111114], [22.0, 215.77419354838705], [23.0, 197.57142857142858], [24.0, 219.28571428571425], [25.0, 221.28571428571428], [26.0, 259.23809523809524], [27.0, 313.1666666666667], [28.0, 358.2352941176471], [29.0, 305.0833333333333], [30.0, 260.51851851851853], [31.0, 231.48275862068965], [32.0, 247.1818181818182], [33.0, 343.5294117647059], [34.0, 328.22580645161287], [35.0, 265.46153846153845], [36.0, 308.9565217391305], [37.0, 302.93103448275866], [38.0, 284.9230769230769], [39.0, 356.73333333333335], [40.0, 504.83333333333337], [41.0, 534.869565217391], [42.0, 434.04761904761904], [43.0, 379.06896551724134], [44.0, 339.4583333333333], [45.0, 355.25], [46.0, 433.31578947368416], [47.0, 493.79999999999995], [48.0, 438.2758620689655], [49.0, 411.4444444444444], [50.0, 461.3029972294526], [1.0, 491.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.313275434243415, 446.3463089330025]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1370.8333333333333, "minX": 1.79685354E12, "maxY": 870869.15, "series": [{"data": [[1.79685366E12, 825003.4166666666], [1.7968536E12, 870869.15], [1.79685354E12, 64143.95]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.79685366E12, 17631.25], [1.7968536E12, 18611.25], [1.79685354E12, 1370.8333333333333]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685366E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 156.7787234042554, "minX": 1.79685354E12, "maxY": 460.62466698009763, "series": [{"data": [[1.79685366E12, 453.78825475599575], [1.7968536E12, 460.62466698009763], [1.79685354E12, 156.7787234042554]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685366E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 156.73829787234035, "minX": 1.79685354E12, "maxY": 460.60037611659675, "series": [{"data": [[1.79685366E12, 453.7778329197676], [1.7968536E12, 460.60037611659675], [1.79685354E12, 156.73829787234035]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685366E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 1.0370554177005773, "minX": 1.79685354E12, "maxY": 10.602127659574455, "series": [{"data": [[1.79685366E12, 1.0370554177005773], [1.7968536E12, 2.023193856762257], [1.79685354E12, 10.602127659574455]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685366E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 7.0, "minX": 1.79685354E12, "maxY": 1110.0, "series": [{"data": [[1.79685366E12, 852.0], [1.7968536E12, 968.0], [1.79685354E12, 1110.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.79685366E12, 583.0], [1.7968536E12, 620.0], [1.79685354E12, 291.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.79685366E12, 771.0], [1.7968536E12, 799.0], [1.79685354E12, 677.8000000000004]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.79685366E12, 663.0], [1.7968536E12, 697.0], [1.79685354E12, 339.9]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.79685366E12, 305.0], [1.7968536E12, 191.0], [1.79685354E12, 7.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.79685366E12, 432.0], [1.7968536E12, 433.0], [1.79685354E12, 128.5]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685366E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 50.0, "minX": 17.0, "maxY": 749.0, "series": [{"data": [[17.0, 50.0], [65.0, 749.0], [64.0, 740.0], [70.0, 608.5], [75.0, 485.0], [73.0, 640.0], [78.0, 560.5], [77.0, 629.0], [80.0, 577.0], [81.0, 670.0], [87.0, 523.0], [86.0, 620.5], [85.0, 625.0], [88.0, 630.5], [91.0, 704.0], [95.0, 468.0], [94.0, 454.5], [93.0, 405.0], [99.0, 452.5], [98.0, 524.0], [96.0, 465.5], [97.0, 488.0], [102.0, 420.5], [103.0, 467.0], [100.0, 466.5], [105.0, 417.0], [106.0, 392.0], [104.0, 517.5], [107.0, 475.0], [110.0, 422.0], [108.0, 440.5], [109.0, 404.5], [111.0, 427.0], [114.0, 419.0], [112.0, 437.0], [115.0, 398.0], [113.0, 399.0], [116.0, 392.0], [118.0, 396.0], [117.0, 377.0], [119.0, 411.0], [121.0, 323.5], [120.0, 426.0], [122.0, 408.0], [123.0, 398.0], [126.0, 412.0], [127.0, 385.0], [124.0, 391.0], [125.0, 417.0], [131.0, 372.0], [130.0, 272.0], [129.0, 381.5], [135.0, 370.0], [134.0, 382.5], [128.0, 373.5], [140.0, 363.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 50.0, "minX": 17.0, "maxY": 749.0, "series": [{"data": [[17.0, 50.0], [65.0, 749.0], [64.0, 740.0], [70.0, 608.5], [75.0, 485.0], [73.0, 640.0], [78.0, 560.5], [77.0, 629.0], [80.0, 577.0], [81.0, 670.0], [87.0, 523.0], [86.0, 620.5], [85.0, 625.0], [88.0, 630.5], [91.0, 704.0], [95.0, 468.0], [94.0, 454.5], [93.0, 405.0], [99.0, 452.5], [98.0, 524.0], [96.0, 465.5], [97.0, 488.0], [102.0, 420.5], [103.0, 467.0], [100.0, 466.5], [105.0, 417.0], [106.0, 392.0], [104.0, 517.5], [107.0, 475.0], [110.0, 422.0], [108.0, 440.5], [109.0, 404.5], [111.0, 427.0], [114.0, 419.0], [112.0, 437.0], [115.0, 398.0], [113.0, 399.0], [116.0, 392.0], [118.0, 396.0], [117.0, 377.0], [119.0, 411.0], [121.0, 323.5], [120.0, 426.0], [122.0, 408.0], [123.0, 398.0], [126.0, 412.0], [127.0, 385.0], [124.0, 391.0], [125.0, 417.0], [131.0, 372.0], [130.0, 272.0], [129.0, 381.5], [135.0, 370.0], [134.0, 382.5], [128.0, 373.5], [140.0, 363.5]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 140.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 8.316666666666666, "minX": 1.79685354E12, "maxY": 106.7, "series": [{"data": [[1.79685366E12, 99.91666666666667], [1.7968536E12, 106.7], [1.79685354E12, 8.316666666666666]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685366E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 7.833333333333333, "minX": 1.79685354E12, "maxY": 106.35, "series": [{"data": [[1.79685366E12, 100.75], [1.7968536E12, 106.35], [1.79685354E12, 7.833333333333333]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79685366E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 7.833333333333333, "minX": 1.79685354E12, "maxY": 106.35, "series": [{"data": [[1.79685366E12, 100.75], [1.7968536E12, 106.35], [1.79685354E12, 7.833333333333333]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685366E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 7.833333333333333, "minX": 1.79685354E12, "maxY": 106.35, "series": [{"data": [[1.79685366E12, 100.75], [1.7968536E12, 106.35], [1.79685354E12, 7.833333333333333]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79685366E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

